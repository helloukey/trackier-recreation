# Phase 0 Research: Trackier Website Recreation

**Date**: 2026-12-19
**Inputs**:
- [spec.md](spec.md)
- [design-research.md](design-research.md), the output of the `design-gate-plan` hook
- [`/DESIGN.md`](../../DESIGN.md)
- the developer's stack brief
- npm registry versions checked on 2026-12-19

No item in the Technical Context remains NEEDS CLARIFICATION. Each decision below gives what was chosen, why, and what else was considered.

## R1. Build tool and framework

- **Decision**: React 19.3 with Vite 8.4 and `@vitejs/plugin-react` 6, written in JavaScript (ES modules, JSX). This produces a client-rendered single-page app.
- **Rationale**:
  - The developer specified this stack.
  - Seven content pages need no server rendering for correctness.
  - Vite gives fast builds with code splitting per route.
  - React 19 lets each page set its document `<title>` and `<meta>` without a helmet library.
- **Alternatives**:
  - Next.js static export: better first paint, but not the requested stack, and it brings conventions we don't need.
  - Astro: least JavaScript, but the developer asked for React and React Router.
  - Prerendering plugins: not needed. The LCP target of 2.5 s or less is reachable with a code-split SPA on a CDN (see R9). Revisit only if a Lighthouse run in Phase 7 fails.

## R2. Styling and design tokens

- **Decision**: Tailwind CSS 4.3 via `@tailwindcss/vite`.
  - Tokens are defined CSS-first in `src/styles/tokens.css` using `@theme`, generated one-to-one from the DESIGN.md frontmatter (mapping in design-research.md §2).
  - Global base styles and keyframes live in `src/styles/base.css` and `src/styles/animations.css`.
- **Rationale**:
  - The developer specified Tailwind.
  - `@theme` turns every token into both a CSS variable and a utility, which enforces the constitution's "centralised tokens" rule (IV).
  - ui-ux-pro-max (html-tailwind) recommends semantic tokens declared in `@theme` over palette utilities.
- **Alternatives**:
  - A tailwind.config.js theme: the v3 pattern, and redundant in v4.
  - CSS Modules: rejected, because two token systems would drift apart.
  - A component kit such as shadcn/ui: rejected. It is a generic design system the brief forbids, and its defaults conflict with the reference's radii and colours.

## R3. Routing, titles, robots and 404

- **Decision**: React Router 8.5 in data-router mode (`createBrowserRouter`).
  - There are 7 routes that mirror the reference paths with trailing slashes (contract: [contracts/routes.md](contracts/routes.md)), plus a catch-all `NotFoundPage`.
  - Every route except Home is code-split with `lazy`.
  - Each page component renders its own `<title>` and `<meta name="description">` (React 19).
  - `index.html` contains `<meta name="robots" content="noindex, nofollow">`, and hosting adds an `X-Robots-Tag: noindex` header (FR-043).
  - `ScrollRestoration` gives standard back and forward behaviour.
- **Rationale**:
  - The developer specified React Router.
  - Its data-router mode provides an error element per route, which the error-boundary rule calls for.
  - Lazy routes follow vercel-react-best-practices `bundle-dynamic-imports`.
- **Alternatives**:
  - Hash routing: rejected, because URLs must match the reference paths.
  - Framework mode (SSR): rejected for the same reasons as in R1.

## R4. Typeface

- **Decision**: **Figtree** (SIL Open Font License), self-hosted via `@fontsource-variable/figtree` 5.3, using weights 400 to 700. The 700 and 500 weights are preloaded.
- **Rationale**: Nine free geometric sans-serifs were measured against Gilroy in headless Chrome ([research/tools/fontmatch.mjs](research/tools/fontmatch.mjs)), across five reference text samples from 18 px to 68 px.
  - Figtree's text widths were within 0.8% of Gilroy's on average, with x-height 1.000× and cap height 1.001× Gilroy's.
  - Next best were Outfit (1.3%), Red Hat Display (1.4%), Urbanist (2.6%) and Manrope (3.1%). Poppins, Lexend and Sora were 10–12% wider.
  - With near-identical widths, line breaks and section heights stay close to the reference (SC-002's 5% tolerance).
  - Self-hosting avoids a runtime request to Google Fonts and keeps the font cached alongside the site.
- **Alternatives**:
  - Google Fonts CDN: an extra third-party connection.
  - Gilroy itself: licence blocked (clarification Q1).

## R5. Image assets

- **Decision**:
  - A one-time script, `scripts/fetch-assets.mjs`, downloads every image URL in scope (the `[IMG:…]` entries in `research/page-dumps/` for the 7 pages, plus the footer and menu images).
  - It saves them under `src/assets/<area>/<name>.<ext>`, where area is `shared`, `home`, `performance`, `affiliate-tracking`, `affiliate-platform`, `pricing`, `about` or `request-demo`.
  - It writes `src/assets/asset-manifest.json`, recording for each file the original URL, the pages it is used on, its dimensions and the capture date (FR-045).
  - Images are imported through **vite-imagetools** 12. Large raster images (hero visuals, dashboards, illustrations wider than 600 px) get responsive AVIF and WebP `srcset`s.
  - Logos, icons and SVGs are imported as-is (most are already AVIF, WebP or SVG).
  - Every `<img>` has explicit `width` and `height`. Images below the fold use `loading="lazy"` and `decoding="async"`, and the hero image uses `fetchpriority="high"`.
- **Rationale**:
  - FR-045 requires the recreation to serve its own copies, with no runtime requests to trackier.com.
  - imagetools produces optimised formats at build time, so there are no manual export steps.
  - Fixed dimensions prevent layout shift (SC-007).
- **Alternatives**:
  - Hotlinking: rejected (clarification Q2).
  - Converting once with sharp and committing the variants: more files to review, and it slows iteration.
  - Using the originals only: misses the speed targets on large dashboards.

## R6. Carousels

- **Decision**: **embla-carousel-react** 8.6 with **embla-carousel-autoplay**, wrapped in one compound component, `ui/Carousel` (Root, Viewport, Slide, Dots, Prev/Next). It is configured per use from the measured settings:
  - logo strip: every 3000 ms, 500 ms transition, 5 or 2 per view;
  - vertical testimonials: every 5000 ms, 300 ms transition, 3 visible, `axis: 'y'`, looping;
  - culture carousel and affiliate slides: as measured.

  The wrapper adds:
  - pausing on hover, on focus within and when off screen;
  - honouring `prefers-reduced-motion`, which disables autoplay;
  - ARIA roles (`region` with `aria-roledescription="carousel"`) and named dot buttons.
- **Rationale**:
  - Four carousel kinds, one of them vertical and looping, would take too long to build from scratch within 48 hours.
  - Embla is dependency-free, about 7 kB, supports a vertical axis and looping, and leaves styling entirely to us, so there's no theme to fight.
- **Alternatives**:
  - Swiper or Slick (what the reference uses): heavier, and ships its own CSS and themes.
  - A fully custom engine: too risky for the deadline.
  - CSS scroll-snap only: autoplay, looping and vertical layouts become fragile.

## R7. Motion

- **Decision**: Use **CSS and IntersectionObserver first**:
  - `ui/Reveal` adds the fadeInUp and zoomIn keyframes (`src/styles/animations.css`) with 0, 150, 300 and 450 ms delays when an element enters the viewport;
  - menus fade in through CSS transitions;
  - accordion height animates with the CSS `grid-template-rows: 0fr → 1fr` technique;
  - the hero word swap is a small hook with CSS transitions (500 ms ease-in-out, ±20 px, every 3000 ms);
  - counters use a `useCountUp` hook driven by requestAnimationFrame.

  **The `motion` package (Framer Motion) is not installed.** It may be added only if a reference animation cannot be matched with CSS, and that would need a recorded justification (constitution IV).
- **Rationale**:
  - Every measured reference animation is a simple opacity or transform transition.
  - CSS handles them with no runtime cost and respects reduced motion through one media query.
  - The developer asked for Framer Motion "only where appropriate", and no measured need exists.
- **Alternatives**: Motion's `whileInView`. It's convenient, but adds about 30 kB or more to every route for no fidelity gain.

## R8. Icons

- **Decision**: **lucide-react** 1.94, imported icon by icon, is used only for generic UI glyphs the reference renders as icon-font characters:
  - chevrons on menu triggers;
  - arrows on CTAs;
  - plus and minus on accordions;
  - the hamburger menu and close icons;
  - social icons, where Lucide's set matches.

  Brand-specific illustrations, icon tiles and mascots always come from the reference's own image files.
- **Rationale**:
  - The developer specified Lucide.
  - Tree-shaken per-icon imports avoid barrel imports (`bundle-barrel-imports`).
  - Where a Lucide glyph doesn't match the reference visually, an inline SVG extracted from the reference is used instead.
- **Alternatives**: Font Awesome, which is what the reference loads. Heavier, and adds a second icon system.

## R9. Performance strategy

Targets from SC-007 and the Visual Reference: LCP of 2.5 s or less, CLS of 0.1 or less, and a response to any input within 200 ms.

- **Decision**:
  - The home route is eager; all other routes are lazy and preloaded when their link is hovered or focused (`bundle-preload`).
  - The hero image is preloaded with `fetchpriority="high"`, and the critical Figtree weights are preloaded.
  - The Vimeo iframe is created only when the video modal opens (`bundle-conditional`, `bundle-defer-third-party`).
  - Every media element has reserved dimensions.
  - There is no analytics or tag manager (the reference's Google Tag Manager is deliberately not reproduced, because no visitor data is collected).
  - Lighthouse runs against the production build in Phase 7.
- **Rationale**: These follow vercel-react-best-practices (critical bundle and rendering rules) and the constitution's performance clause.

## R10. Forms

- **Decision**:
  - The forms are built in house with no form library: `forms/Field` and its primitives, a `useFormState` hook, and pure validators in `src/lib/validation.js`.
  - Validation runs on blur and on submit. After a failed submit, focus moves to `forms/ErrorSummary`, which links to each invalid field, and the inline errors stay.
  - Submission is simulated: the button is disabled, the reference's "Please wait…" state shows for 1200 ms, then the success state appears with the demonstration notice.
  - No network call is made, and nothing is written to storage (FR-033, FR-034).
  - The Pricing wizard keeps its state in `QuoteWizardProvider`, a reducer that holds the answers for step 1 and step 2 (FR-035).
  - The phone field is a native `<select>` of country dial codes (`src/data/countries.js`) next to an `<input type="tel">`.
- **Rationale**:
  - There are two forms with about 15 fields in total. A form library adds weight and a learning step for no benefit.
  - ui-ux-pro-max (`--domain ux`) gives the error-summary and on-blur rules.
- **Alternatives**:
  - react-hook-form with zod: about 25 kB, unnecessary at this size.
  - intl-tel-input: a third-party widget with its own styling.

## R11. Dialogs (video modal, chat popup, mobile menu)

- **Decision**: Use the native `<dialog>` with `showModal()`, wrapped in `ui/Dialog`.
  - It provides the focus trap, Escape to close, a backdrop and the inert background natively.
  - Closing on a backdrop click and returning focus to the trigger are added in the wrapper.
  - The mobile menu uses a disclosure panel, not a modal: it is a `button` with `aria-expanded` plus a panel, and, as on the reference, page scrolling is **not** locked while it's open (measured 2026-12-20). `useScrollLock` is used only by the modal dialogs (FR-003).
- **Rationale**: Native `<dialog>` is supported in all the browsers in SC-010 and needs no dependency.
- **Alternatives**: Radix Dialog or Headless UI. Good accessibility, but an extra dependency that native `<dialog>` makes unnecessary.

## R12. Testing and verification

- **Decision**:
  - **Playwright** 1.66 (`@playwright/test`) for end-to-end tests:
    - route and link crawl (SC-003);
    - interaction tests for menus, tabs, accordions, carousels, dialogs and forms (SC-004, SC-005);
    - the browser matrix in SC-010 via projects for Chromium, Firefox and WebKit, plus device emulation for "Mobile Safari" and "Mobile Chrome". Real-device checks are done manually and logged in `design-review.md`.
  - **@axe-core/playwright** 4.14 for accessibility audits (SC-006).
  - **Visual comparison** (SC-002), with `scripts/compare-screenshots.mjs` using **pixelmatch** 8 and **pngjs** 7:
    1. Capture the recreation with the same procedure as the reference: full page at 375, 768, 1280 and 1440 px in Chromium.
    2. Write a diff PNG and a mismatch percentage for each page and width to `specs/001-trackier-site-recreation/visual-diff/`.
    3. Compare **section heights** numerically. Every section root carries `data-section="<inventory-id>"`, and heights are checked against `reference/measurements/computed.json`, flagging any difference over 5%.
  - **Vitest** 5 for the pure logic: validators, the wizard reducer and the count-up maths.
  - **Lighthouse** (`npx lighthouse` against `vite preview`) for SC-007.
- **Rationale**:
  - One Playwright toolchain covers end-to-end tests, the browser matrix, accessibility and capture.
  - Comparing section heights turns SC-002 into a pass/fail number.
  - Pixel diffs remain a visual aid, since the font substitution creates expected anti-aliasing noise.
  - The `webapp-testing` skill (Python Playwright) is not used, because JavaScript Playwright is native to this project.
- **Alternatives**:
  - Playwright's own `toHaveScreenshot` baselines: they compare the recreation with itself, not with the reference. They are used only to guard against regressions once a page is signed off.
  - Percy or Chromatic: paid external services.

## R13. Hosting and deployment

- **Decision**: **Vercel** using the static Vite preset. `vercel.json` provides:
  - an SPA rewrite to `/index.html`, so deep links and refreshes work (edge case "Deep links");
  - an `X-Robots-Tag: noindex` header;
  - long-lived cache headers for hashed assets.

  A preview is deployed at the end of Phase 2, so deployment problems surface early. Production is deployed in Phase 7. A Netlify equivalent (`netlify.toml` with the same rewrite and header) is documented in the README as a fallback.
- **Rationale**: The developer named Vercel or Netlify. Vercel's static Vite preset needs no configuration beyond the rewrite and headers.
- **Alternatives**: GitHub Pages, which has no rewrite rules and needs a 404.html hack for SPA routes.

## R14. Tooling and code quality

- **Decision**:
  - ESLint **9.39.5** (flat config), plus `eslint-plugin-jsx-a11y` and `eslint-plugin-react-hooks`. *Changed 2026-12-20 from ESLint 10: jsx-a11y 6.10.2 supports ESLint ≤ 9.*
  - Vitest runs on jsdom **27.4.0**. *Changed 2026-12-20 from 31.3: jsdom ≥ 30 needs Node ^22.22 or ^24.15, and the machine has Node 23.7 and 22.13.*
  - Installs use `npm ci`; dependency changes need npm ≥ 12, because npm 11.5.2 crashes resolving vitest's optional peers (docs/ai-workflow.md).
  - Prettier defaults.
  - Impeccable's design hook runs on every UI edit, and `npx impeccable detect src/` is a Phase 7 gate.
  - Node ≥ 22.12 (local: 23.7), npm.
- **Rationale**: These give static accessibility checks and hook-rule safety at low cost, and Impeccable is mandated by the constitution (II, III).

## R15. 48-hour schedule and risk

- **Decision**: a time-boxed plan with checkpoints (see plan.md, "Implementation Phases & 48-Hour Schedule").
- **Risks and mitigations**:
  1. **Underestimating the homepage**: it has the most section types. Shared sections are built there first and reused on other pages.
  2. **Visual drift late in the build**: every page is compared with its reference as soon as it's finished, not only in Phase 7.
  3. **Deployment surprises**: a preview is deployed at the end of Phase 2.
  4. **Running out of time**: the degradation order needs the developer's approval and must be recorded in `design-review.md`. First, reduce entrance animations to static (valid under the reduced-motion rule). Then simplify the culture carousel to its static first slide. **Never drop sections, links or form behaviour.**
- **Alternatives**: phasing by page only, with no shared-component phase. Rejected: it would duplicate code across pages (constitution IV).
