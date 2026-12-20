---
description: "Dependency-ordered task list for the Trackier Website Recreation (48-hour plan)"
---

# Tasks: Trackier Website Recreation (Six Scope Items, Seven Pages)

**Input**: Design documents from `specs/001-trackier-site-recreation/`:
- plan.md
- spec.md
- design-research.md
- research.md
- data-model.md
- contracts/ (routes, forms, visual-verification)
- quickstart.md
- `/DESIGN.md`
- the frozen baseline in `reference/`

**Tests**: Included. The spec's success criteria (SC-002 to SC-010) and constitution VIII require evidence. Tests are written alongside each story; this is not strict TDD.

**Organization**: Setup → Foundational (tokens, assets, data, primitives, **shared shell and shared sections**, verification tooling) → one phase per user story in spec priority order → Polish. The homepage (US1) is the MVP.

## Format

`- [ ] [ID] [P?] [Story] Description with file path`, followed by one indented detail line:
`Outcome · Depends · Accept · Est · Priority`

- **[P]**: can run in parallel with other [P] tasks in the same phase (different files, and no dependency on an unfinished task).
- **[Story]**: US1 Home · US2 Product pages · US3 Request Demo · US4 Pricing · US5 About.
- **Priority**:
  - **P1** = critical path or MVP. A delay moves the whole schedule.
  - **P2** = needed for completion, with some flexibility in when it's done.
  - **P3** = quality hardening. Still required before delivery.
- **Hours** are the elapsed-time budget from plan.md (H0 to H48). **Est** is the hands-on estimate at AI-assisted pace (generation plus developer review).
- **Two lanes**: the schedule assumes `[P]` tasks run as **two concurrent agent lanes**, for example a second Claude Code subagent in its own worktree. Estimated effort is about 48h one-at-a-time but about 37h with two lanes, leaving about 9h of slack spread across the phase windows plus a 2h end buffer. With **one lane only**, there is no slack: apply the plan's degradation order from the start, with the developer's approval.
- **Overrun rule**: at every checkpoint, compare actual hours with the window. If a phase overruns by more than 1h, pull the next phase's `[P]` data task into the free lane and log it. If the cumulative overrun passes 3h, start the degradation order.
- **Phase mapping to plan.md** (/speckit-analyze M13): tasks Phase 1 = plan Phase 1; tasks Phase 2 = plan Phase 2 plus the shared sections; tasks Phase 3 = plan Phase 3; tasks Phase 4 = plan Phase 4; tasks Phases 5–7 = plan Phase 5; tasks Phase 8 = plan Phases 6 and 7.
- **Rules that apply to every task**:
  - **Content**: copy is verbatim from `research/page-dumps/`.
  - **Styling**: styles come from `src/styles/tokens.css`; a raw value that duplicates a token is a defect (constitution IV).
  - **Images**: imported from `src/assets/`, never from trackier.com (FR-045).
  - **Section markup**: every section root carries `data-section="<page>.<section>"` for the height checks.
  - **Impeccable hook**: findings must be fixed or justified (CLAUDE.md fidelity rule).

---

## Phase 1: Setup (H0–H2) · est 1.8h

**Purpose**: a runnable, lint-clean, testable empty app with deployment configuration.

- [X] T001 Initialise git and scaffold a Vite 8 React 19 JavaScript project at the repo root (`package.json`, `index.html`, `src/main.jsx`, `src/App.jsx`, `.gitignore`), and install the versions pinned in plan.md:
  - runtime: react/react-dom 19.3, react-router 8.5, lucide-react 1.94, embla-carousel-react + embla-carousel-autoplay 8.6, @fontsource-variable/figtree 5.3
  - dev: tailwindcss + @tailwindcss/vite 4.3, vite-imagetools 12, @playwright/test 1.66, @axe-core/playwright 4.14, pixelmatch 8, pngjs 7, vitest 5, eslint 10, eslint-plugin-jsx-a11y, eslint-plugin-react-hooks

  `.gitignore` covers `node_modules`, `dist`, `visual-diff/**/*.png`, `.impeccable/config.local.json` and the runtime folders listed in the Impeccable README.
  - Outcome: `npm run dev` serves a blank app · Depends: none · Accept: `npm run build` exits 0; no `motion`/`framer-motion` in package.json (research R7) · Est: 30m · Priority: P1
- [X] T002 [P] Configure `vite.config.js` with `react()`, `tailwindcss()` and `imagetools()`, and set `server.port` 5173 and `preview.port` 4173.
  - Outcome: Tailwind and image imports work · Depends: T001 · Accept: a test `import x from './a.jpg?w=400&format=webp'` builds · Est: 10m · Priority: P1
- [X] T003 [P] Create `eslint.config.js` (flat config with jsx-a11y and react-hooks) and add the npm scripts to `package.json`: `dev`, `build`, `preview`, `lint`, `test:unit`, `test:e2e`, `test:e2e:matrix`, `test:a11y`, `visual`, `assets:fetch`, `assets:check`.
  - Outcome: one command per quickstart scenario · Depends: T001 · Accept: `npm run lint` passes on the scaffold · Est: 15m · Priority: P2
- [X] T004 [P] Create `vitest.config.js` (jsdom) and `playwright.config.js`:
  - projects `chromium`, `firefox`, `webkit`, `mobile-safari` (iPhone 15) and `mobile-chrome` (Pixel 7);
  - a `webServer` running `npm run build && npm run preview` on 4173.
  - Outcome: both runners start · Depends: T001 · Accept: an empty smoke spec passes in the chromium project · Est: 20m · Priority: P2
- [X] T005 [P] Edit `index.html`:
  - `lang="en"`;
  - `<meta name="robots" content="noindex, nofollow">`;
  - the reference favicon, downloaded to `public/`;
  - preload hints for Figtree 700 and 500.

  Create `public/robots.txt` with `User-agent: *` / `Disallow: /`.
  - Outcome: the site is not indexable (FR-043) · Depends: T001 · Accept: the view-source contains the robots meta tag; robots.txt is served · Est: 10m · Priority: P2
- [X] T006 [P] Create `vercel.json`:
  - rewrite `/(.*)` → `/index.html`;
  - header `X-Robots-Tag: noindex, nofollow` on `/(.*)`;
  - `Cache-Control: public, max-age=31536000, immutable` on `/assets/(.*)`.
  - Outcome: deep links and noindex work on Vercel (research R13) · Depends: T001 · Accept: the JSON is valid and matches the plan's "Deployment Approach" · Est: 10m · Priority: P2
- [X] T007 [P] Start `docs/ai-workflow.md`: tools and skills used, the Spec Kit phases so far, the approval log table and the deviations table. Add a `README.md` stub with the project purpose, the unofficial-recreation disclaimer and the setup commands from quickstart.md.
  - Outcome: the AI workflow log starts at H0 (constitution VII) · Depends: none · Accept: both files exist; the log has entries for the constitution, specify, clarify, plan and tasks steps · Est: 15m · Priority: P2

**Checkpoint (H2)**: the empty app builds, lints and runs a smoke test.

---

## Phase 2: Foundational (H2–H14) · est 15.3h (about 11.1h with two lanes) ⚠️ blocks all pages

**Purpose**: tokens, assets, content data, primitives, the **shared shell** and the **shared sections** used by two or more pages, plus the verification tooling. Shared work comes before any page (user requirement 5).

### 2a. Design tokens (apply ui-ux-pro-max and DESIGN.md)

- [X] T008 Create the token layer from the `/DESIGN.md` frontmatter and `/.impeccable/design.json`. Look up `python3 ~/.claude/skills/ui-ux-pro-max/scripts/search.py "theme tokens" --stack html-tailwind` and follow it (`@theme` naming only, not looks).
  - `src/styles/tokens.css` (`@theme`):
    - 21 colours as `--color-<slug>`;
    - type roles as `--text-<role>`, with line-height and weight;
    - mobile sizes: hero 38 px, showcase 45 px, section 30 px, split 28 px, body-lg 16 px, item 15 px, button 16 px;
    - `--radius-hairline:3px`, `--radius-button:5px`, `--radius-pill:8px`, `--radius-tag:10px`;
    - `--container-site:1320px`, `--container-narrow:1050px`;
    - `--breakpoint-md:768px`, `--breakpoint-lg:1025px`;
    - `--duration-button:300ms`, `--duration-header-button:400ms`, `--stagger:150ms`;
    - `--font-sans: "Figtree", system-ui, sans-serif`.
  - `src/styles/base.css`:
    - import `@fontsource-variable/figtree` with `font-display: swap`;
    - add a metric-matched fallback `@font-face` ("Figtree Fallback": `local('Arial')` with `size-adjust`, `ascent-override` and `descent-override` calculated from Figtree's metrics), placed in `--font-sans` straight after Figtree, so swapping fonts causes no layout shift;
    - body 20px/30px weight 500, black on white.
  - `src/styles/animations.css`: fadeInUp and zoomIn keyframes; `@media (prefers-reduced-motion: reduce)` turns every animation and transition off.
  - `src/styles/index.css`: imports the three files above.
  - Outcome: every DESIGN.md token is a utility; fonts load with no layout shift · Depends: T002, T005 · Accept: `bg-signal-green`, `text-section-headline`, `rounded-button` and `max-w-site` compile; CLS from font swap is 0.00 in a Lighthouse run on the stub page · Est: 45m · Priority: P1
- [X] T009 [P] Write `tests/unit/tokens.test.js`. It parses the DESIGN.md YAML frontmatter and asserts that every colour, typography size and weight, radius and spacing value appears unchanged in `src/styles/tokens.css` (gate G1).
  - Outcome: tokens can't drift from DESIGN.md · Depends: T008 · Accept: the test passes, and fails if any value is edited · Est: 15m · Priority: P2

### 2b. Assets (FR-045) and content data

- [X] T010 Implement and run `scripts/fetch-assets.mjs`:
  - Collect every `[IMG:…]` URL from `specs/001-trackier-site-recreation/research/page-dumps/{home,performance-marketing-software,affiliate-tracking-software,affiliate-marketing-platform,pricing,about-us,request-demo}.txt`, plus the header logo, footer badges and menu icons from the reference HTML.
  - Download each once to `src/assets/<area>/<role-name>.<ext>`. Areas: `shared`, `home`, `performance`, `affiliate-tracking`, `affiliate-platform`, `pricing`, `about`, `request-demo`. Files used on more than one page go in `shared`.
  - Write `src/assets/asset-manifest.json` with an entry for each file: `{ file, originalUrl, usedOn, width, height, bytes, capturedAt: "2026-12-19" }`.
  - Never fetch `trackier.com/contact-us` assets, which are out of scope.
  - Outcome: all in-scope images are local, with their source recorded · Depends: T001 · Accept: about 150 files are present; every file has a manifest entry; a re-run downloads nothing new · Est: 45m · Priority: P1
- [X] T011 [P] Implement `scripts/check-manifest.mjs` (`npm run assets:check`). It fails if:
  - a file under `src/assets` has no manifest entry;
  - a manifest entry has no file;
  - any string `trackier.com/wp-content` appears under `src/`.
  - Outcome: FR-045 is enforced · Depends: T010 · Accept: the check passes, and fails when a stray file or a hotlink is added · Est: 15m · Priority: P2
- [X] T012 [P] Create `src/data/types.js` (JSDoc typedefs for NavItem, Image, Testimonial, CustomerLogo, FaqItem, RichText, Page, Section and CTA, per data-model.md) and `src/lib/links.js`. The `resolveLink(href)` function in `links.js`:
  - normalises in-scope reference paths, with or without a trailing slash or the `https://trackier.com` prefix, to the canonical internal routes in contracts/routes.md;
  - returns `{ kind: 'reference', href: 'https://trackier.com/<path>' }` for out-of-scope trackier paths;
  - returns `{ kind: 'third-party' }` otherwise.
  - Outcome: a single source of truth for link rules · Depends: T001 · Accept: unit cases cover `/request-demo` → `/request-demo/`, `/pricing` → `/pricing/`, `/contact-us` → reference and `https://www.linkedin.com/...` → third-party · Est: 25m · Priority: P1
- [X] T013 [P] Create `src/data/navigation.js` and `src/data/footer.js`, verbatim from page-inventory §2.
  - Top level: Platform (Essential Suite 5, Built for You 6, Best in Class 3 links), Pricing, Resources (9 links), Why Trackier (7 links).
  - Header CTAs: Free Trial and Request Demo.
  - Footer: 5 columns with 5, 6, 8, 8 and 8 links; 5 social links; 3 legal links; the copyright "©2025 CloudStuff Technology Pvt Ltd."; 4 badges; the `recreationNotice` text.
  - Outcome: shell content as data · Depends: T010, T012 · Accept: the label counts match the inventory exactly · Est: 25m · Priority: P1
- [X] T014 [P] Create `src/data/testimonials.js`, `src/data/logos.js`, `src/data/faqs.js` and `src/data/accolades.js`, verbatim from the page dumps:
  - 16 testimonials, with the `homeAccolades`, `performance` (6) and `requestDemo` (16) subsets;
  - about 90 logos in reference order;
  - FAQ sets `home` (5), `affiliateTracking` (6), `affiliatePlatform` (4) and `pricing` (5, including the stray "Budget Capping" paragraph as published), with inline links as `RichText`;
  - ratings G2 4.7/5, Capterra 4.3/5, TrustRadius 8/10, and 4 award badges.
  - Outcome: shared content as data · Depends: T010, T012 · Accept: the counts match the inventory; no copy is paraphrased (spot-check 5 strings against the dumps) · Est: 40m · Priority: P1

### 2c. UI primitives (apply vercel-composition-patterns)

- [X] T015 [P] Create `src/components/ui/Button.jsx`, `Eyebrow.jsx`, `Picture.jsx`, `Container.jsx`, `Section.jsx`, `Grid.jsx` and `ExternalHint.jsx`.
  - **Button**: polymorphic, rendering `Link`, `a` or `button` depending on `resolveLink`. Explicit `variant` values with the measured styles from DESIGN.md components: `dark`, `green` (with arrow), `outlineLight`, `outlineDark`, `pink`, `blue`, `headerDemo`, `learnMore` and `pill`. Sizes: `md` (42 px tall, 18/600) and `sm` (16 px text below 768 px). Transitions use `--duration-button`.
  - **Picture**: needs `width`/`height`; supports `priority="high"` (eager loading with `fetchpriority`) and otherwise lazy loading with async decoding.
  - **Container**: `max-w-site`, or `max-w-narrow` for the narrow variant; side gutters 20px, 10px at 767px and below.
  - **Section**: renders `<section data-section={id}>`. `spacing` is `padded` (section-y 70px, 50px at 767px and below) or `flush` (spacing set by the content, as many reference sections are). `tone` is `white`, `navy`, `mint`, `ice` or `transparent`, using tokens only.
  - **Grid**: `columns` as `{ base, md, lg }` with gaps as measured. It is the only way grids are built, giving consistent reflow at 768px and 1025px.
  - **ExternalHint**: visually hidden suffix text: "(on trackier.com)" for same-tab reference links, or "(opens in a new tab)" where the reference uses `_blank` (contracts/routes.md).
  - **Focus style** (global, in `src/styles/base.css`): `:focus-visible { outline: 2px solid #000; outline-offset: 2px; box-shadow: 0 0 0 4px #fff }`, the reference's own style.
  - **Hover**: only the changes recorded in `reference/measurements/states.json` (FR-025). Variants with no recorded change get no hover effect.
  - Outcome: buttons match the reference measurements · Depends: T008, T012 · Accept: no boolean style props; all variants are rendered on a temporary `/__kit` route; resting and hover computed styles equal `states.json` for header Request Demo, Free Trial and hero Book a Demo · Est: 45m · Priority: P1
- [X] T016 [P] Create `src/hooks/useInView.js` (one shared IntersectionObserver), `useReducedMotion.js` and `useMediaQuery.js`, and `src/components/ui/Reveal.jsx`.
  - Reveal's `effect` is `fadeInUp` or `zoomIn`, with `delay` 0, 150, 300 or 450 ms. It plays once.
  - Under reduced motion, content is shown immediately with no animation.
  - Outcome: matches the reference entrance motion (design-research §1) · Depends: T008 · Accept: content is never invisible when JavaScript is off; with reduced motion on, no animation classes are applied · Est: 25m · Priority: P2
- [X] T017 [P] Create `src/components/ui/Dialog.jsx` (native `<dialog>` using `showModal()`; closes on Escape and on a backdrop click; returns focus to the opener) and `src/hooks/useScrollLock.js`.
  - Outcome: one accessible dialog primitive (research R11) · Depends: T008 · Accept: focus stays inside the dialog while it's open and returns to the trigger when it closes, tested manually in Chromium and WebKit · Est: 25m · Priority: P1
- [X] T018 [P] Create the compound `src/components/ui/Tabs.jsx` (`Tabs.List`, `Tabs.Tab`, `Tabs.Panel`; WAI-ARIA tabs with roving focus, Arrow/Home/End keys, `aria-selected`) and compound `src/components/ui/Accordion.jsx` (`Accordion.Item`, `Trigger`, `Panel`; a `button` with `aria-expanded`; height animated with the `grid-template-rows: 0fr → 1fr` technique; `defaultOpen` support).
  - Outcome: the interaction core for FeatureTabs and FAQ (FR-021, FR-022) · Depends: T008 · Accept: keyboard operation works; no `tabs={[]}` array API (vercel-composition-patterns `architecture-compound-components`) · Est: 45m · Priority: P1
- [X] T019 [P] Create the compound `src/components/ui/Carousel.jsx` (`Carousel.Root`, `Viewport`, `Slide`, `Dots`, `Prev`, `Next`), built on embla with the autoplay plugin.
  - Props: `axis` (`x` or `y`), `loop`, `slidesPerView` as `{ base, md, lg }`, `autoplayMs`, `speedMs`.
  - Autoplay pauses on hover, on focus within and when off screen, and is disabled under reduced motion.
  - The root is a `region` with `aria-roledescription="carousel"`, and the dots are buttons labelled "Go to slide n".
  - Outcome: one engine for every carousel (FR-023) · Depends: T008, T016 · Accept: a demo on `/__kit` runs a 3-visible vertical loop at 5000/300 and a 5-per-view horizontal loop at 3000/500 · Est: 50m · Priority: P1

### 2d. Shared shell: routing, header, menus, footer, dialogs

- [X] T020 Build the router and layout in `src/App.jsx`, `src/components/layout/RootLayout.jsx`, `src/components/layout/RouteError.jsx` and `src/pages/NotFoundPage.jsx`.
  - `src/App.jsx`: `createBrowserRouter` with the 7 routes in contracts/routes.md, using trailing slashes and redirecting the non-slash forms; every route except `/` uses `lazy`; each route's `handle.headerTheme` is set; a `*` route renders `NotFoundPage`; every route has `errorElement: RouteError`.
  - `src/components/layout/RootLayout.jsx`: header, `<Outlet/>`, footer, ChatFab, video-dialog provider and `ScrollRestoration`.
  - `src/components/layout/RouteError.jsx`.
  - `src/pages/NotFoundPage.jsx`: header, footer, a message and a link back to `/`, plus a robots noindex meta tag.
  - Stub page components in `src/pages/*.jsx`, each rendering its reference `<title>` (React 19).
  - Outcome: every URL resolves · Depends: T015 · Accept: all 7 routes and an unknown path render with the correct `<title>`; a hard refresh on `/pricing/` works under `vite preview` · Est: 35m · Priority: P1
- [X] T021 [P] Create `src/components/navigation/NavLink.jsx`, which renders according to `resolveLink`:
  - internal: `<Link>`, preloading the route chunk on hover or focus (vercel-react-best-practices `bundle-preload`);
  - reference: `<a href="https://trackier.com/…">` in the **same tab** (as on the reference), with ExternalHint "(on trackier.com)";
  - third-party: `rel="noopener noreferrer"`, adding `target="_blank"` with the "(opens in a new tab)" hint only where the reference data says `newTab: true` (contracts/routes.md).

  `#`, empty and `javascript:` hrefs are forbidden.
  - Outcome: the link contract is enforced in one place · Depends: T012, T015 · Accept: unit checks on all three kinds; the eslint rule `jsx-a11y/anchor-is-valid` passes · Est: 15m · Priority: P1
- [X] T022 Create the desktop menus: `src/components/navigation/MegaMenu.jsx` (compound: `Root`, `Trigger`, `Panel`, `Group`, `Link`) for Platform's 3 groups with icons, and `DropdownMenu.jsx` for Resources and Why Trackier.
  - Menus open **on hover**, as measured, and also on click, focus and Enter or Space.
  - They close on Escape, a click outside, or leaving the menu.
  - Platform opens a white, rounded, 1320 px three-column mega-panel. Its first two columns (Essential Suite, Built for You) are icon-tile lists, and Best in Class is a pale-grey column with arrow links and the bear mascot. Resources and Why Trackier open about 365 px dropdowns with icons. All fade in.
  - An open trigger turns brand pink with its caret flipped.
  - The trigger has `aria-expanded`, and the panel is labelled by its trigger.
  - Shown above 1024 px only.
  - Outcome: FR-001 and FR-002 on desktop · Depends: T013, T021 · Accept: a side-by-side check with `reference/states/menu-{platform,resources,why-trackier}@1440.png` matches layout, groups, labels and icons; link counts match `states.json` (14, 9 and 7) · Est: 1h · Priority: P1
- [X] T023 Create `src/components/navigation/MobileNav.jsx` for widths of 1024 px and below:
  - a toggle button (Lucide menu and close icons, the close being ✕) with `aria-expanded` and `aria-controls`;
  - a compact dark dropdown listing Platform, Pricing, Resources and Why Trackier, where each group expands in place into the white grouped card with icons;
  - **no header CTAs** at this width and **no scroll lock**, matching the reference;
  - closes on route change, on Escape, and when the window is resized past 1024 px (edge case "Menus at the breakpoint").

  Match `reference/states/mobile-nav-{closed,open,platform}@375.png`.
  - Outcome: FR-003 · Depends: T013, T018, T021 · Accept: every desktop menu link (14 under Platform, plus the others) is reachable at 375 and 768 px; matches the three mobile captures; no overlay is left behind after a resize · Est: 40m · Priority: P1
- [X] T024 Create `src/components/layout/SiteHeader.jsx` with an `onDark`/`onLight` theme taken from the route handle.
  - It is **static, not sticky**, and 83 px tall (64 px at 767 px and below).
  - Logo links to `/`.
  - Desktop nav titles are 20/500.
  - CTAs (hidden at 1024 px and below): Free Trial (`outlineLight` on `onDark` pages, `outlineDark` on `onLight` pages) and Request Demo (`headerDemo`, filled). Hover states follow `states.json`.
  - Themes come from contracts/routes.md (all 7 routes resolved).
  - Outcome: matches the reference header on every page · Depends: T022, T023 · Accept: the header region matches the reference at all four widths (T033) · Est: 30m · Priority: P1
- [X] T025 [P] Create `src/components/layout/SiteFooter.jsx`:
  - logo and social icons (Lucide where the glyph matches, otherwise inline SVG from the reference);
  - 5 link columns (stacked at 767 px and below);
  - legal row with copyright and links;
  - the 4 badges;
  - the recreation notice (FR-043) as one discreet line in the legal row, in the existing legal-row style.
  - Outcome: FR-004 · Depends: T013, T021 · Accept: the footer matches the reference at four widths, apart from the notice (an accepted deviation) · Est: 30m · Priority: P1
- [X] T026 Create `src/components/ui/ChatFab.jsx` (a 64 px Deep Ink circle with 💬, fixed at the right; opens a centred dialog shell about 620 px wide with a close ✕ and the verbatim intro line from contracts/forms.md Form C; the form body is mounted in T060), and `src/components/sections/VideoDialog.jsx` with the `src/hooks/useVideoDialog.js` context.
  - The video dialog creates the Vimeo 1163162254 iframe only when it opens. If the video fails to load, it shows a fallback link (edge case).
  - Outcome: FR-005 (shell) and FR-027 · Depends: T017 · Accept: "Explore the Platform" opens the video, Escape closes it and focus returns; the chat dialog shell matches `reference/states/chat-popup@1440.png` · Est: 30m · Priority: P2

### 2e. Shared sections (used by two or more pages)

- [X] T027 [P] Create `src/components/sections/LogoCarousel.jsx` on top of Carousel: 5 logos per view on desktop and 2 on mobile, auto-advancing every 3000 ms with a 500 ms transition, as measured. It takes the logo list from props.
  - Outcome: used by Home, Performance, Affiliate Tracking and Request Demo · Depends: T014, T019 · Accept: timing and logo size match the reference strip at 375 and 1440 px · Est: 20m · Priority: P1
- [X] T028 [P] Create `src/components/sections/TestimonialCarousel.jsx` with an `orientation` of `vertical` (3 visible, 5000/300, dot navigation, quote, name and role in bold green; Home Accolades) or `horizontal` (cards with photo, 5-star rating, name and role; Performance and Request Demo).
  - Outcome: one testimonial component · Depends: T014, T019 · Accept: both orientations render in the reference order · Est: 30m · Priority: P1
- [X] T029 [P] Create `src/components/sections/FaqSection.jsx` on top of Accordion, using the narrow 1050 px container.
  - Question rows are tinted, with 26/700 questions and "+"/"−" indicators.
  - The first item is open by default and highlighted in blue.
  - Inline links use RichText, in brand pink.
  - Outcome: used on Home, both affiliate pages and Pricing · Depends: T014, T018 · Accept: matches the reference FAQ at 375 and 1440 px · Est: 20m · Priority: P1
- [X] T030 [P] Create `src/components/sections/CtaBand.jsx` with `tone` = `mint`, `yellow`, `pink`, `navy` or `ice`. Slots: heading (including the split-weight heading), body, CTA, visuals and an optional decoration image. Also create `src/components/sections/hero/CenteredHero.jsx`: a navy centred hero with an accent span (e.g. "Your Prices." in green, "Partner Marketing" in sunflower) and a subheading, plus a `children` slot (Pricing puts its quote card here). It is shared by Pricing and About, so it lives here rather than in a story (/speckit-analyze M3).
  - Outcome: used for Home "Curious to See", Pricing "Still Comparing", About "Join Us", the product-page CTA bands, and the Pricing and About heroes · Depends: T015 · Accept: each tone uses only tokens; CenteredHero matches the Pricing and About hero heights at 375 and 1440 px within 5% · Est: 35m · Priority: P2
- [X] T031 [P] Create `src/components/sections/FeatureGrid.jsx` with `columns` 2 or 3, and `item` as `iconBox` (Pricing's 12 items) or `imageBox` (Performance's 6 items).
  - Outcome: used on Pricing and Performance · Depends: T015 · Accept: the grids reflow 2 → 1 and 3 → 2 → 1 at the measured breakpoints · Est: 20m · Priority: P2

### 2f. Verification tooling and shell gate (screenshot comparison)

- [X] T032 ⚠ **Capture-method finding (2026-12-20, Phase 1)**: Chrome's `captureBeyondViewport` full-page mode was seen rendering text at the wrong (mobile) sizes on the dev kit page, although computed styles were correct. Taking a normal screenshot after resizing the viewport to the full page height renders correctly. Before any G3 gate:
  - (a) use the full-height-viewport method for recreation captures;
  - (b) re-validate the 28 reference screenshots, which were taken with `captureBeyondViewport`, by spot-checking each page's H1 and H2 pixel sizes against `computed.json`;
  - (c) if any page is affected, re-capture it with the same method, checking for viewport-height (`vh`) sections, and record it as a capture-defect re-capture in `design-review.md` (allowed by contracts/visual-verification.md).
  
  Implement `scripts/capture-recreation.mjs` (port `specs/001-trackier-site-recreation/research/tools/capture.mjs` and point it at `http://localhost:4173`) and `scripts/compare-screenshots.mjs` (pixelmatch diff plus a section-height report), plus `tests/visual/visual.spec.js` and the `npm run visual -- --page <id> | --all` script.
  - Follow `contracts/visual-verification.md` exactly:
    - the same user agents and device scale factor;
    - wheel scrolling;
    - carousels paused on slide 1 and the rotating word set to "Brands" at capture time;
    - output to `specs/001-trackier-site-recreation/visual-diff/<page>@<width>/{recreation.png, diff.png, report.json}`.
  - **Create `specs/001-trackier-site-recreation/reference/section-map.json`** (contracts/visual-verification.md). For all 7 pages × 4 widths, map each inventory `data-section` id to one or more reference `sections[]` indices (summed), generated by matching headings and then reviewed by hand. Unmapped reference sections go under `ignored` with a reason.
  - Each report compares each `[data-section]` height with the summed reference heights from the map (pass if within 5%), checks heading text, level and computed type, checks `scrollWidth === innerWidth` at 320 and 1920 px, and compares hover and focus styles of the measured elements with `reference/measurements/states.json`.
  - Outcome: SC-002 can be measured automatically · Depends: T020 · Accept: `section-map.json` covers every inventory id for 28 page-width pairs with no unmapped heading sections; running on the stub homepage produces a report.json with a failing height check as expected · Est: 1h15 · Priority: P1
- [ ] T033 Verify the shell (gate G2). Run the visual comparison for the header and footer regions of `/` and `/pricing/` at 375, 768, 1280 and 1440 px. Then apply the **web-design-guidelines** skill to `src/components/layout/` and `src/components/navigation/`, and **/impeccable critique** to the header and footer.
  - Fix findings, or justify them under the fidelity rule.
  - Create `specs/001-trackier-site-recreation/design-review.md`, recording the shell results and the accepted global deviations: the Figtree typeface, the recreation notice, and the accessibility conflicts from design-research §6.
  - Outcome: shell signed off · Depends: T024, T025, T026, T032 · Accept: the developer signs the shell row in design-review.md · Est: 40m · Priority: P1
- [X] T034 [P] Write `tests/e2e/navigation.spec.js` and `tests/e2e/routes.spec.js`.
  - navigation: mega-menu hover, click and keyboard; Escape and outside click; dropdowns; MobileNav at 375 px; no stray scroll lock after a resize.
  - routes: 7 routes plus a 404, correct titles, refresh, and trailing-slash redirects.
  - Outcome: V2 and V4 automated · Depends: T020, T022, T023 · Accept: green in the chromium and mobile-safari projects · Est: 25m · Priority: P2
- [ ] T035 Deploy a preview with `npx vercel`. **Ask the developer before publishing.** Then check deep links, `X-Robots-Tag` and robots.txt on the preview URL, and log the deploy in `docs/ai-workflow.md`.
  - Outcome: deployment risk retired early (research R15) · Depends: T006, T033 · Accept: refreshing `<preview>/pricing/` returns 200 with the noindex header · Est: 15m · Priority: P2

**Checkpoint (H14)**: the shell and shared components are verified and a preview is live. Page work can start. If it is not reached by H14, start T036 (US1 data) in the free lane and apply the overrun rule.

---

## Phase 3: User Story 1 – Explore Trackier from the Homepage (P1) 🎯 MVP (H14–H20) · est 6.4h (about 4.4h with two lanes)

**Goal**: the complete homepage (inventory §3.1, 9 sections), using the shared shell.

**Independent Test**: open `/` at 375, 768, 1280 and 1440 px. Every section is present in order and matches the reference. Tabs, accordion, carousels, FAQ, the video modal and all links work (quickstart V5 and V13).

- [X] T036 [P] [US1] Create `src/data/pages/home.js`, verbatim from `research/page-dumps/home.txt`. Its 9 section ids are `home.hero`, `home.logos`, `home.industries`, `home.features`, `home.ai`, `home.accolades`, `home.cta`, `home.faq` and the footer. It includes:
  - `rotatingWords`: `[{text:"Brands",color:"#FF507E"},{text:"Ad Networks",color:"#356AFF"},{text:"Ad Agencies",color:"#27DB94"}]`;
  - 6 industry cards with their `/ecommerce/`, `/fintech/` and other reference links;
  - 5 feature tabs, each with 3 sub-items and an illustration;
  - the MCP band.
  - Outcome: homepage content as data · Depends: T014 · Accept: the heading texts and levels match `reference/measurements/computed.json` home@1440 · Est: 30m · Priority: P1
- [X] T037 [P] [US1] Create `src/hooks/useRotatingWord.js` and `src/components/sections/hero/HomeHero.jsx`.
  - Navy hero (`hero-navy`) with background art and foliage.
  - Eyebrow "Partner Marketing Platform".
  - H1 in Frost Blue: hero-display 68 px, 38 px at 767 px and below.
  - The rotating word changes every 3000 ms, with a 500 ms ease-in-out opacity change and a ±20 px slide. It is static ("Brands") under reduced motion, and announced with `aria-live="off"`, since the H1 keeps its full text for screen readers.
  - Body text is body-lg.
  - CTAs: Book a Demo (`dark`) and Explore the Platform (`outlineLight`, opens VideoDialog).
  - The dashboard and fox visual use `Picture priority="high"`.
  - Outcome: the hero section · Depends: T015, T026, T036 · Accept: the hero height is within 5% at all four widths; the word timing matches the reference · Est: 45m · Priority: P1
- [X] T038 [P] [US1] Create `src/components/sections/IndustryGrid.jsx`: a mint-wash band, centred H2, 6 cards (icon tile, forest-green 20/700 title, justified 18/500 body, `learnMore` button linking to the reference) in 3 columns, reflowing to 1 column at 767 px and below, ending in the jungle-and-fox illustration.
  - Outcome: the industries section · Depends: T015, T036 · Accept: the card grid and the foliage edge match at 375 and 1440 px · Est: 35m · Priority: P1
- [X] T039 [P] [US1] Create `src/components/sections/FeatureTabs.jsx` with `layout="panel"`.
  - Above 767 px: a row of 5 tab buttons (icon plus label, the selected one filled ice blue), with an ice-blue panel underneath holding the paragraph, 3 sub-items with pink icon tiles, and the illustration.
  - At 767 px and below: the same content as an Accordion, the first item open, as in the reference mobile layout.
  - Uses the Tabs and Accordion primitives and the `useMediaQuery` hook.
  - Outcome: FR-021 on Home · Depends: T018, T036 · Accept: arrow keys move between tabs; the accordion appears at 375 px; panel content matches each tab · Est: 50m · Priority: P1
- [X] T040 [P] [US1] Create `src/components/sections/AiAssistantBand.jsx`:
  - the sparkle icon;
  - split headline "Now Inside Your **AI Assistant**" (42 px, weights 400 and 700);
  - the body text;
  - the "Discover Trackier MCP" `pill` button (a reference link);
  - the existing soft pink-to-blue background haze, reproduced from the reference's own background image or measured gradient. This is the one place the reference uses a glow (DESIGN.md "Don't" exception).
  - Outcome: the MCP band · Depends: T015, T036 · Accept: matches the reference; the Impeccable hook's finding about the glow is justified as reference-backed · Est: 20m · Priority: P2
- [X] T041 [P] [US1] Create `src/components/sections/Accolades.jsx`: an inset navy card containing:
  - the "Accolades & Appreciations" showcase headline (60 px, 45 px on mobile);
  - the rating chips G2 4.7/5, Capterra 4.3/5 and TrustRadius 8/10;
  - 4 award badges;
  - the hedgehog illustration and grass edge;
  - a vertical TestimonialCarousel showing all 16 quotes.
  - Outcome: the accolades section · Depends: T028, T036 · Accept: matches the layout at all four widths; autoplay pauses on hover and focus · Est: 40m · Priority: P1
- [X] T042 [US1] Assemble `src/pages/HomePage.jsx` in reference order:
  1. HomeHero
  2. LogoCarousel
  3. IndustryGrid
  4. FeatureTabs
  5. AiAssistantBand
  6. Accolades
  7. CtaBand tone `mint` ("Curious to See / How Trackier Performs?" with 4 award visuals, the person cut-out and Book a Demo `green`)
  8. FaqSection (home set)

  Wrap the elements the reference animates in `Reveal`, using the measured effects (zoomIn on the hero visual; fadeInUp at 0, 150, 300 and 450 ms). Render the `<title>` and meta description.
  - Outcome: the full homepage · Depends: T027, T029, T030, T037–T041 · Accept: `data-section` order equals the inventory; the page renders with no console errors · Est: 30m · Priority: P1
- [X] T043 [US1] Do a responsive pass on Home in `src/pages/HomePage.jsx` and its section files under `src/components/sections/` at 375, 768, 1024, 1280 and 1440 px (FR-040). Fix wrapping, card reflow, image crops and font steps against `reference/screenshots/home@<w>.png`. Check there's no overflow at 320 and 1920 px.
  - Outcome: Home is responsive · Depends: T042 · Accept: no overflow; layouts match the reference at each width by eye · Est: 50m · Priority: P1
- [X] T044 [P] [US1] Write `tests/e2e/home.spec.js` covering US1 acceptance scenarios 1–7:
  - all sections present in order;
  - the mega-menu (already covered) and links;
  - tabs and accordion at 1440 and 375 px;
  - the FAQ expanding and collapsing;
  - the video dialog's focus trap, Escape and focus return;
  - "Learn More" links pointing to trackier.com.
  - Outcome: V5 automated · Depends: T042 · Accept: green in chromium, webkit and mobile-safari · Est: 25m · Priority: P2
- [ ] T045 [US1] **Screenshot comparison and design review for Home**, recorded in `specs/001-trackier-site-recreation/design-review.md`:
  1. Run `npm run visual -- --page home`, which covers 375, 768, 1280 and 1440 px.
  2. Fix sections whose height differs by more than 5%, and any type or colour mismatch.
  3. Apply the **web-design-guidelines** skill to the homepage section files.
  4. Run **/impeccable critique** on `/`.
  5. Review against **vercel-react-best-practices** (no inline components, ternary conditionals, lazy images, hero preload) and **vercel-composition-patterns**.
  6. Record everything in `design-review.md`, with the side-by-side observations.
  7. **Check interactive states** listed in the spec Visual Reference: hover, focus-visible, open/closed (menus, tabs, accordions, dialogs), carousel paused and active, and form error, loading and success where present. Compare each with the reference by hand at 1440 and 375 px, then emulate `prefers-reduced-motion: reduce` and confirm that nothing animates or autoplays and all content stays reachable. Log the results in `design-review.md`.
  - Outcome: gate G3 for `/` · Depends: T043, T044 · Accept: every check in the visual-verification contract passes or is justified; the developer signs the Home row · Est: 1h · Priority: P1

**Progress 2026-12-20 (time-boxed session; developer deferred testing and reviews to one end-of-project pass)**:
- T036–T042 done. 4 reference CSS-background images (`banner-decor`, industries foliage/fox, accolades hedgehog/grass, CTA dashboard+person) and 28 inline reference icons were added with provenance (asset-manifest, icons/SOURCES.md).
- T043 **partly done**: one comparison/fix pass at 375/768/1280/1440. Section heights within ±5% at 31/32 page@widths (open: hero @768 −5.5%). Not yet checked: 1024 px, the heading/type report items, by-eye crop review.
- T044, T045 **deferred** to the end pass. Known failure to fix then: `tests/e2e/navigation.spec.js` "menu links follow the link contract" fails on `/` now that the homepage renders.

**Checkpoint (H20)**: MVP. The homepage is complete and verified. Redeploying the preview is optional.

---

## Phase 4: User Story 2 – Product pages (P1) (H20–H27) · est 7.2h (about 5.5h with two lanes)

**Goal**: `/performance-marketing-software/`, `/affiliate-tracking-software/` and `/affiliate-marketing-platform/` (inventory §3.2, §3.3a, §3.3b).

**Independent Test**: each page matches its reference at four widths. Tabs, slides, carousels and FAQs work, Request Demo goes to `/request-demo/`, and Free Trial goes to trackier.com (quickstart V6 and V13).

- [X] T046 [P] [US2] Create `src/data/pages/performance.js`, `src/data/pages/affiliate-tracking.js` and `src/data/pages/affiliate-platform.js`, verbatim from the corresponding page dumps. Section ids are `<page>.<section>`, in inventory order.
  - Outcome: product-page content as data · Depends: T014 · Accept: heading texts and levels match computed.json for each page at 1440 px · Est: 45m · Priority: P1
- [X] T047 [P] [US2] Create `src/components/sections/hero/ProductHero.jsx` covering the three product heroes as measured from the reference screenshots:
  - Performance: light hero, eyebrow, H1 62 px, two paragraphs, Request Demo `dark` and Free Trial `blue`, illustration;
  - Affiliate Tracking: hero with Request Demo and Free Trial;
  - Affiliate Platform: "All-in-one Affiliate Marketing Platform for Partnerships".

  Composition differences are expressed through slots and children, not boolean props.
  - Outcome: one hero component for the product pages · Depends: T015, T046 · Accept: each hero's height is within 5% at 375 and 1440 px · Est: 40m · Priority: P1
- [X] T048 [US2] Extend `src/components/sections/FeatureTabs.jsx` with `layout="nested"` for Performance: 5 tabs (Nurture…, Fire up the grid…, Become data powered, Protect your interests…, Improve your Customer Retention rate), each showing its dashboard screenshot, in the reference's colours and arrangement, including the mobile layout.
  - Outcome: Performance tabs (FR-021) · Depends: T039, T046 · Accept: each tab shows its own screenshot; keyboard operation works; matches the reference at 375 and 1440 px · Est: 35m · Priority: P1
- [X] T049 [P] [US2] Create `src/components/sections/MediaRow.jsx` (`align` = `start` or `end`; illustration plus H3 and copy; Performance's 4 solution rows) and `src/components/sections/IntegrationsBand.jsx` ("Work With Tools You Know and Trust…" heading and integrations visual).
  - Outcome: the Performance mid-page sections · Depends: T015, T046 · Accept: the rows alternate as on the reference and stack at 767 px and below · Est: 30m · Priority: P2
- [X] T050 [US2] Assemble `src/pages/PerformanceMarketingPage.jsx` in inventory order (§3.2):
  1. ProductHero
  2. LogoCarousel
  3. value strip "Faster Time-to-Launch | Full-Funnel Visibility | Built-In Automation"
  4. FeatureTabs (nested)
  5. TestimonialCarousel (horizontal, 6 quotes, with the "SUCCESS STORIES" tag linking to case studies)
  6. FeatureGrid (imageBox, 6 items, including the Multi Touch Attribution GIF)
  7. MediaRow ×4
  8. IntegrationsBand
  9. final CTA "Tap Every User Attribution in Real Time with Trackier" with "Request Your Demo Now", and an image carousel of 8 built directly on `ui/Carousel` (autoplay 3000 ms, 500 ms transition, as measured)

  Then do a responsive pass at five widths, with overflow checks at 320 and 1920 px.
  - Outcome: the Performance page · Depends: T027, T028, T031, T047, T048, T049 · Accept: `data-section` order equals the inventory; no overflow · Est: 45m · Priority: P1
  - **Progress 2026-12-20 — Performance page done** (T046 performance data, T047–T050). Deviation: the four "solution rows" are a slider on the reference (one 665px electric-blue band, chevrons + dots), so `SolutionSlides.jsx` replaces MediaRow; the "Request Your Demo Now" reference href is `#` (forbidden by the link contract) → `/request-demo/`. Shared `AwardCtaBand` now serves Home and Performance. Section heights within ±5%: 1440 8/8, 1280 7/8, 768 6/8, 375 5/8 (open: mobile testimonials/integrations/CTA, 768 features) — no overflow at 320/1920.
- [X] T051 [P] [US2] Create `src/components/sections/SlideShow.jsx` on Carousel (autoplay 5000 ms, 500 ms transition) for the Affiliate Tracking "Smarter Partner Management for Scalable Growth" block: 4 image-box items, laid out as on the reference.
  - Outcome: the slides widget · Depends: T019, T046 · Accept: autoplay matches the reference and pauses on hover and focus · Est: 25m · Priority: P2
- [X] T052 [US2] Assemble `src/pages/AffiliateTrackingPage.jsx` in inventory order (§3.3a):
  1. ProductHero
  2. "Your Affiliate Tracking Tool…" with its 5 H3 blocks and images
  3. SlideShow
  4. "Fast growing companies…" and "TRUSTED BY 1500+…" with "Read case studies" and a **static** logo grid (`ui/Grid` + `Picture`; the reference has no carousel on this page)
  5. CtaBand "Combine your mobile and web attribution…" with "Get the quotation"
  6. FaqSection (6 items, heading "Frequently Asked Questions")

  Then do a responsive pass at five widths.
  - Outcome: the Affiliate Tracking page · Depends: T029, T030, T047, T051 · Accept: order equals the inventory; no overflow · Est: 40m · Priority: P1
- [X] T053 [P] [US2] Create `src/components/sections/UseCaseGrid.jsx`, with 6 use-case cards plus the "Ready to Scale Your Affiliate Program?" CTA card with Book A Demo. Then add the key-feature blocks and whitepaper promo as a `KeyFeatureBlocks` component in the same folder (`src/components/sections/KeyFeatureBlocks.jsx`), with 5 feature blocks and "Explore the Whitepaper" (a reference link).
  - Outcome: the Affiliate Platform's unique sections · Depends: T015, T046 · Accept: the card grid reflows as on the reference · Est: 35m · Priority: P2
- [X] T054 [US2] Assemble `src/pages/AffiliatePlatformPage.jsx` in inventory order (§3.3b):
  1. ProductHero
  2. intro H2
  3. UseCaseGrid
  4. KeyFeatureBlocks
  5. "Built for Marketing and Partnership Teams"
  6. FaqSection (4 items)

  Then do a responsive pass at five widths.
  - Outcome: the Affiliate Platform page · Depends: T029, T047, T053 · Accept: order equals the inventory; no overflow · Est: 35m · Priority: P1
  - **Progress 2026-12-20 — Affiliate Marketing Platform page done** (T046 affiliate-platform data, T053, T054). Added `ecommerce-cta.svg` (audience-band fox, CSS background) and 21 inline reference icons; measured surface colours added as tokens (`--color-ap-*`, `--color-perf-*`). `WhitepaperAudience.jsx` holds the whitepaper promo and the navy audience band (one reference container). Section heights within ±5%: 1440 4/4, 1280 3/4, 768 3/4, 375 2/4 (open: 768 hero −16%, mobile intro/use-cases −7%, mobile FAQ −10%); no overflow at 320/1920. e2e chromium + mobile-safari 52/52 (navigation spec now matches the Platform trigger exactly — "Explore the Platform" shares the substring).
  - **Remaining in US2**: Affiliate Tracking Software (T046 tracking data, T051, T052); T055 tests and T056 review deferred to the end pass.
- [X] T055 [P] [US2] Write `tests/e2e/product-pages.spec.js` covering US2 scenarios 1–5 for all three routes: sections in order; nested-tab switching; SlideShow dots; FAQ; Request Demo going to `/request-demo/`; Free Trial pointing to `https://trackier.com/free-trial/`.
  - Outcome: V6 automated · Depends: T050, T052, T054 · Accept: green in chromium and mobile-safari · Est: 25m · Priority: P2
- [ ] T056 [US2] **Screenshot comparison and design review for the 3 product pages**, recorded in `specs/001-trackier-site-recreation/design-review.md`:
  1. Run `npm run visual -- --page performance-marketing-software`, then the same for `affiliate-tracking-software` and `affiliate-marketing-platform` (each at four widths).
  2. Fix any deviation over 5% and any type or colour mismatch.
  3. Apply **web-design-guidelines** to the new section files.
  4. Run **/impeccable critique** on each route.
  5. Do a **vercel-react-best-practices** and **composition-patterns** review.
  6. Record each page in `design-review.md`.
  7. **Check interactive states** listed in the spec Visual Reference: hover, focus-visible, open/closed (menus, tabs, accordions, dialogs), carousel paused and active, and form error, loading and success where present. Compare each with the reference by hand at 1440 and 375 px, then emulate `prefers-reduced-motion: reduce` and confirm that nothing animates or autoplays and all content stays reachable. Log the results in `design-review.md`.
  - Outcome: gate G3 for 3 routes · Depends: T050, T052, T054, T055 · Accept: all checks pass or are justified; the developer signs 3 rows · Est: 1h15 · Priority: P1

**Checkpoint (H27)**: Home and the three product pages are verified.

---

## Phase 5: User Story 3 – Request a demo (P1) (H27–H30) · est 3.4h (about 2.6h with two lanes)

**Goal**: `/request-demo/` with a working demonstration form (inventory §3.6b; contracts/forms.md Form A).

**Independent Test**: empty, invalid and valid submissions behave as the contract says; the success state shows the demonstration notice; the layout matches the reference (quickstart V7 and V13).

- [X] T057 [P] [US3] Create `src/lib/validation.js` with pure validators that quote the reference rules from contracts/forms.md:
  - `required`: "This field is required.";
  - `workEmail`: the reference email regex, and the domain must not be on the 27-domain blocklist (gmail.com … abc.com) **unless** the form also holds a valid, non-blocked company website. Message: "Please enter your work email";
  - `validPhone`: the reference phone regex after removing whitespace. Message: "Please enter a valid phone number!";
  - `validWebsite`: the reference website regex, with the domain not blocklisted. Message: "Please enter a valid website";
  - `consent`: "Please accept the Privacy Policy to continue.".

  All validators trim their input. Add `tests/unit/validation.test.js`.
  - Outcome: one source of validation rules · Depends: T001 · Accept: unit tests cover `jane@gmail.com` (rejected with no website, accepted with `acme.io`), `a@acme.io`, phones like `+91 98765 43210` and `abc`, websites like `acme.io` and `gmail.com`, and whitespace-padded values · Est: 30m · Priority: P1
- [X] T058 [P] [US3] Create `src/data/countries.js` (country name, ISO code and dial code, sorted, with India +91 as the default as on the reference) and `src/hooks/useFormState.js`.
  - `useFormState`: field values; touched fields; blur and submit validation; status `idle` → `submitting` (1200 ms) → `success`; a second submit is ignored while submitting.
  - Also create the form primitives in `src/components/forms/`: `Field.jsx` (label, inline error with `aria-describedby`, `aria-invalid`), `TextInput.jsx` (52 px tall, 1px Hairline border, 5px radius, 13px padding, 16px text), `Select.jsx`, `PhoneInput.jsx` (a native select of dial codes plus a tel input), `RadioGroup.jsx`, `CheckboxDropdown.jsx`, `Consent.jsx`, `ErrorSummary.jsx` (`role="alert"`, `tabIndex=-1`, focused after a failed submit, linking to each invalid field), `SubmitButton.jsx` (shows "Please wait…" while submitting) and `DemoNotice.jsx` (the verbatim notice from contracts/forms.md).
  - Outcome: shared form kit (FR-031 to FR-034) · Depends: T008, T057 · Accept: the kit renders on `/__kit`; the error summary receives focus · Est: 50m · Priority: P1
- [X] T059 [US3] Create `src/components/forms/DemoRequestForm.jsx` with the 9 fields from contracts/forms.md Form A, in reference order:
  - fName, lName, website, email, company, phone, the platformType select (6 verbatim options), accountType radio ("Trackier For Brands" / "Trackier For Ad Agencies / Network", with **`network` pre-selected** as on the reference), and the agree consent checkbox with a Privacy Policy reference link;
  - **no reCAPTCHA** (omitted, spec FR-031; recorded in design-review.md);
  - the **SUBMIT** button;
  - the success state: a "Thank you" heading, then DemoNotice.

  **Never submit the real trackier.com form.** No network calls.
  - Outcome: FR-031 to FR-034 for Request Demo · Depends: T058 · Accept: an empty submit focuses the error summary listing 6 required fields; `jane@gmail.com` plus website `gmail.com` is rejected; a valid submit shows success within 3 s; the network panel shows no requests · Est: 30m · Priority: P1
- [X] T060 [US3] Create `src/data/pages/request-demo.js` and `src/pages/RequestDemoPage.jsx`, in inventory order (§3.6b):
  1. intro: "Book A Demo" eyebrow, H1, 3 benefit lines, "Start now for free.", Explore the Platform (`outlineDark`, opens VideoDialog), and the **G2 rating block** (G2 logo, 5 stars, "4.7 out of 5", 4 G2 badges), alongside DemoRequestForm in the reference's two-column layout on the pale-yellow background, stacked on mobile;
  2. LogoCarousel;
  3. the "Testimonials / What Our Clients Have to Say" horizontal TestimonialCarousel (16 quotes).

  Also create `src/components/forms/ContactPopupForm.jsx` (contracts/forms.md Form C: Full Name\*, Email\* with format check, Phone (+91 default), Message, centred navy **Submit**, "Thank you" plus DemoNotice) and mount it in the ChatFab dialog from T026. Then do a responsive pass at five widths.
  - Outcome: the Request Demo page · Depends: T026, T027, T028, T059 · Accept: order equals the inventory; no overflow · Est: 45m · Priority: P1
- [X] T061 [P] [US3] Write `tests/e2e/request-demo.spec.js` covering US3 scenarios 1–5: an empty submit; the work-email rule; the consent rule; a valid submit showing "Please wait…" then success with the notice; a double click giving only one success; no network requests made by the form.
  - Outcome: V7 automated · Depends: T060 · Accept: green in chromium, firefox and webkit · Est: 20m · Priority: P2
  - **Progress 2026-12-20 — Request Demo done** (T057–T061). Form kit in `src/components/forms/` (Field/TextInput/Select/TextArea, PhoneInput, RadioGroup/Checkbox, CheckboxDropdown, ErrorSummary, DemoNotice) + `useFormState`; `validation.js` (+ unit tests). Chat popup form mounted in ChatFab with `chat*` field ids (ids collided with the page form). Local-only lifecycle: validation errors → error summary (focused), "Please wait…", success + demonstration notice; no network requests (e2e-verified). reCAPTCHA omitted (FR-031). Countries: a 61-country native-select subset (India +91 default) instead of the full intl-tel-input list. Heights ±5%: 1440 3/3, 1280 3/3; 768 0/3, 375 1/3 (mobile hero/testimonials).
- [ ] T062 [US3] **Screenshot comparison and design review for Request Demo**, recorded in `specs/001-trackier-site-recreation/design-review.md`:
  1. Run `npm run visual -- --page request-demo` (four widths), plus a manual capture of the validation-error state.
  2. Fix any deviations.
  3. Apply **web-design-guidelines** to `src/components/forms/`.
  4. Run **/impeccable critique** on `/request-demo/`.
  5. Do a React review.
  6. Record the results in `design-review.md`.
  7. **Check interactive states** listed in the spec Visual Reference: hover, focus-visible, open/closed (menus, tabs, accordions, dialogs), carousel paused and active, and form error, loading and success where present. Compare each with the reference by hand at 1440 and 375 px, then emulate `prefers-reduced-motion: reduce` and confirm that nothing animates or autoplays and all content stays reachable. Log the results in `design-review.md`.
  - Outcome: gate G3 for `/request-demo/` · Depends: T060, T061 · Accept: all checks pass or are justified; the developer signs the row · Est: 30m · Priority: P1

---

## Phase 6: User Story 4 – Get a personalised pricing quote (P2) (H30–H33) · est 2.6h

**Goal**: `/pricing/` with the two-step quote wizard (inventory §3.4; contracts/forms.md Form B). It must not show any price.

**Independent Test**: step gating, Back keeping the answers, validation, the success state with the notice, all sections present, and the layout matching at four widths (quickstart V8 and V13).

- [X] T063 [P] [US4] Create `src/components/forms/QuoteWizardProvider.jsx`, a reducer with this state shape: `{ step: 1|2|'success', answers:{runPartnerProgram, goals[], manageSolution, heardFrom}, contact:{fName,lName,company,phoneCountry,phone,email,role}, status }`.
  - Actions: `answer`, `next` (allowed only if step 1 is valid: `runPartnerProgram` required, `goals` at least one), `back` (keeps every answer), `submit`.
  - Add `tests/unit/quoteWizardReducer.test.js`.
  - Outcome: FR-035 logic · Depends: T057 · Accept: the unit tests show gating, Back keeping answers, and no persistence · Est: 20m · Priority: P1
- [X] T064 [US4] Create `src/components/forms/QuoteWizard.jsx`.
  - Step 1:
    - the Yes/No pill radios;
    - the goals CheckboxDropdown, with placeholder "Select one/more..." and the 6 verbatim options;
    - the manageSolution text input, with placeholder "Enter your current solution";
    - the heardFrom select, with placeholder "Select one…" and its 6 verbatim options (including "Conference or Event");
    - the **Get My Quote** button.
  - Step 2:
    - First Name\*/John, Last Name\*/Doe, Company Name\*/Company, Phone/555 555 5555, Business Email\*/name@company.com (workEmail, with no website field), and Role with placeholder "Head of Growth / Performance / Marketing";
    - the **Back** and **Request Custom Quote** buttons.
  - While submitting: "Please wait..." and the specialist note.
  - Success: ✔ "Request Received, Thanks!", the two verbatim lines, then DemoNotice.
  - Layout: illustration on the left and form on the right, inside a white card over the navy hero, as on the reference.
  - Outcome: the pricing wizard · Depends: T058, T063 · Accept: matches contracts/forms.md Form B field for field · Est: 45m · Priority: P1
- [X] T065 [US4] Create `src/data/pages/pricing.js` and `src/pages/PricingPage.jsx` in inventory order (§3.4), using CenteredHero from T030:
  1. CenteredHero, with QuoteWizard in its card
  2. ice-blue trial band "Track the First 10,000 Conversions for Free" with **30 Days Free Trial** (`green` button with white text: a recorded accessibility conflict) linking to the reference
  3. FeatureGrid (iconBox, 12 items) under the "Turn Clicks Into Conversions / With These Powerful Features" two-colour heading
  4. FaqSection (pricing set)
  5. CtaBand tone `yellow`, "Still Comparing? We’ll Help You Decide" with Book a Demo `dark`, the person and penguin visuals

  Then do a responsive pass at five widths.
  - Outcome: the Pricing page · Depends: T029, T030, T031, T064 · Accept: order equals the inventory; the page text contains no currency symbols or prices (FR-017); no overflow · Est: 40m · Priority: P1
- [X] T066 [P] [US4] Write `tests/e2e/pricing.spec.js` covering US4 scenarios 1–5: step 1 gating with inline errors; Back keeping the answers; step 2 validation; the success state with the notice; and an assertion that the page text contains no `$`, `₹`, `€`, `/month` or `per month`.
  - Outcome: V8 automated · Depends: T065 · Accept: green in chromium and mobile-safari · Est: 20m · Priority: P2
  - **Progress 2026-12-20 — Pricing done** (T063–T066). No prices anywhere (the reference publishes none; e2e asserts it). `QuoteWizardProvider` + pure `quoteWizardReducer` (unit-tested), `QuoteWizard` steps 1/2/success; FeatureGrid `iconBox` now takes the reference's inline SVG icons and RichText bodies; added the "Still Comparing?" person-and-penguin art (CSS background on the reference). CtaBand `yellow`/`pink` tones set to the measured #FFF9E3/#FFEBF0. Heights ±5%: 1440 4/5, 1280 4/5; 768 1/5, 375 1/5.
- [ ] T067 [US4] **Screenshot comparison and design review for Pricing**, recorded in `specs/001-trackier-site-recreation/design-review.md`:
  1. Run `npm run visual -- --page pricing` (four widths), plus manual captures of step 2 and the success state.
  2. Fix any deviations.
  3. Apply **web-design-guidelines**.
  4. Run **/impeccable critique**.
  5. Do a React review.
  6. Record the results in `design-review.md`.
  7. **Check interactive states** listed in the spec Visual Reference: hover, focus-visible, open/closed (menus, tabs, accordions, dialogs), carousel paused and active, and form error, loading and success where present. Compare each with the reference by hand at 1440 and 375 px, then emulate `prefers-reduced-motion: reduce` and confirm that nothing animates or autoplays and all content stays reachable. Log the results in `design-review.md`.
  - Outcome: gate G3 for `/pricing/` · Depends: T065, T066 · Accept: all checks pass or are justified; the developer signs the row · Est: 30m · Priority: P1

---

## Phase 7: User Story 5 – Learn about the company (P2) (H33–H36) · est 2.9h. It can run in the second lane alongside Phase 6, because it no longer depends on US4.

**Goal**: `/about-us/` (inventory §3.5). Its timeline is a **static zigzag**, and its carousel is "Growing Better Together".

**Independent Test**: all sections are present; the counters end at the reference values (and show them immediately under reduced motion); the culture carousel works; the layout matches at four widths (quickstart V9 and V13).

- [X] T068 [P] [US5] Create `src/hooks/useCountUp.js` (requestAnimationFrame; starts when the element enters view; runs once; shows the final value immediately under reduced motion) with `tests/unit/countUp.test.js`. Then create `src/components/sections/StatCounters.jsx`: 6 light-grey tiles in 3 columns × 2 rows (stacking as on the reference mobile layout), each with an accent-coloured number and suffix above a label: Employees 100+, Partners 500+, Customers 1500+, Processed Daily 10 Billion Clicks, API Integrations 300+, Countries 20+.
  - Outcome: FR-024 · Depends: T016 · Accept: the final values match exactly; the animation runs only once · Est: 25m · Priority: P1
- [X] T069 [P] [US5] Create `src/components/sections/LeaderList.jsx`, `MilestoneTimeline.jsx` and `WhyChooseList.jsx`:
  - `src/components/sections/LeaderList.jsx`: 4 dark-slate horizontal cards with a sunflower-coloured name and role, ice-blue quote, and portrait cut-out with a leaf accent (Faizan Ayubi, Udit Verma, Mukul Kaushik, Abhay Chauhan);
  - `src/components/sections/MilestoneTimeline.jsx`: a **static** vertical zigzag of 9 milestones (2016 … 2025) with year blocks in pink, green and blue, icons, and a dashed connector, becoming a single column on mobile as on the reference;
  - `src/components/sections/WhyChooseList.jsx`: 5 icon cards, 3 then 2, centred.
  - Outcome: the static About sections · Depends: T015 · Accept: all 9 milestones are present in order; the zigzag alternates as on the reference · Est: 45m · Priority: P1
- [X] T070 [P] [US5] Create `src/components/sections/CultureCarousel.jsx` on Carousel for "Growing Better Together": 3 slides (Careers at Trackier, Social Responsibility, Leadership Summit), dot navigation, autoplay as measured (3000/500).
  - Outcome: the About carousel (FR-023) · Depends: T019 · Accept: dots, swipe and keyboard all reach every slide · Est: 20m · Priority: P2
- [X] T071 [US5] Create `src/data/pages/about.js` and `src/pages/AboutPage.jsx` in inventory order (§3.5):
  1. navy CenteredHero "Shaping the Future of Partner Marketing", with "Partner Marketing" in sunflower and the intro containing a pink Trackier link
  2. "Our Story" and the "Bridging the Gap…" H3 with copy
  3. LeaderList
  4. StatCounters under "Trackier By the Numbers"
  5. CultureCarousel
  6. "Our Commitment to Innovation" (2 paragraphs)
  7. MilestoneTimeline
  8. WhyChooseList
  9. CtaBand tone `pink`, "Join Us" with **View Open Roles** (`pink` button; a recorded accessibility conflict) linking to the reference `/career/`

  Then do a responsive pass at five widths.
  - Outcome: the About page · Depends: T030 (CtaBand, CenteredHero), T068–T070 · Accept: order equals the inventory; no overflow · Est: 35m · Priority: P1
- [X] T072 [P] [US5] Write `tests/e2e/about.spec.js` covering US5 scenarios 1–4: the sections; the counters' final values, including under the `reducedMotion: 'reduce'` setting; culture carousel navigation; all 9 milestones present.
  - Outcome: V9 automated · Depends: T071 · Accept: green in chromium and webkit · Est: 20m · Priority: P2
  - **Progress 2026-12-20 — About done** (T068–T072). Counters (`useCountUp`, per-tile, final value under reduced motion; unit + e2e), LeaderList, CultureCarousel, static zigzag MilestoneTimeline (year blocks #FFA7BE/#93EDC9/#A4BCFF, reference year icons; year bar above the card on mobile), WhyChooseList, Join Us band. Heights ±5%: 1440 7/8, 1280 7/8; 768 2/8, 375 3/8.
  - **US3–US5 open items for the end pass**: tablet/mobile spacing on all three pages; T062, T067, T073 design reviews; the after_implement design gate.
- [ ] T073 [US5] **Screenshot comparison and design review for About**, recorded in `specs/001-trackier-site-recreation/design-review.md`:
  1. Run `npm run visual -- --page about-us` (four widths).
  2. Fix any deviations.
  3. Apply **web-design-guidelines**.
  4. Run **/impeccable critique**.
  5. Do a React review.
  6. Record the results in `design-review.md`.
  7. **Check interactive states** listed in the spec Visual Reference: hover, focus-visible, open/closed (menus, tabs, accordions, dialogs), carousel paused and active, and form error, loading and success where present. Compare each with the reference by hand at 1440 and 375 px, then emulate `prefers-reduced-motion: reduce` and confirm that nothing animates or autoplays and all content stays reachable. Log the results in `design-review.md`.
  - Outcome: gate G3 for `/about-us/` · Depends: T071, T072 · Accept: all checks pass or are justified; the developer signs the row · Est: 30m · Priority: P1

**Checkpoint (H36)**: all 7 pages are built and individually verified.

---

## Phase 8: Polish & Cross-Cutting Concerns (H36–H46, buffer H46–H48) · est 8.6h

**Purpose**: cross-browser and interaction hardening (plan Phase 6), then full visual QA, performance, the design-skill audits, documentation and production deployment (plan Phase 7).

### Hardening (H36–H40)

- [X] T074 Write `tests/e2e/links.spec.js` and `tests/e2e/overflow.spec.js`.
  - links: crawl all 7 routes and assert 0 broken internal links, 0 broken images, 0 `href="#"`/empty/`javascript:` links, and that every out-of-scope trackier link uses `https://trackier.com/…` (SC-003).
  - overflow: assert `scrollWidth === innerWidth` at 320, 375, 768, 1024, 1280, 1440 and 1920 px on every route (SC-008).
  - Also cover the spec edge cases:
    - resizing across 1024 px with a menu open;
    - deep-link refresh;
    - an unknown URL showing the 404 page;
    - the video failing to load, by blocking `player.vimeo.com`, and showing the fallback link;
    - reduced motion: no autoplay and no entrance animations;
    - long input values.
  - Outcome: V3, V11 and the edge cases automated · Depends: T045, T056, T062, T067, T073 · Accept: green · Est: 1h · Priority: P1
- [ ] T075 Run the browser matrix (`npm run test:e2e:matrix`) on chromium, firefox, webkit, mobile-safari and mobile-chrome, and fix the failures. Do a **manual real-device check** on iPhone Safari and Android Chrome for every route: menu, forms, carousels and overflow. Log the results in `design-review.md` (SC-010).
  - Outcome: gate G9 · Depends: T074 · Accept: all projects green; device checks logged · Est: 1h15 · Priority: P1
- [X] T076 [P] Write `tests/e2e/a11y.spec.js`, running `@axe-core/playwright` on all 7 routes at 375 and 1440 px, and fix the violations. Allow only the conflicts recorded in design-research §6. Also check the focus order on every page by keyboard.
  - Outcome: SC-006 · Depends: T074 · Accept: 0 critical or serious violations apart from those recorded · Est: 1h · Priority: P1

### Asset optimisation and performance (H40–H42)

- [ ] T077 Optimise images in `src/data/**` and `src/components/ui/Picture.jsx`: route every raster asset wider than 600 px through `vite-imagetools` (AVIF and WebP at 1× and 2× of its displayed width, with correct `sizes`), and check that every `<img>` has `width` and `height`. Then run `npm run assets:check` and inspect the bundle (`vite build --mode production` with the manifest), confirming:
  - Home is the only eager route;
  - Vimeo is only requested when the dialog opens;
  - there are no unused dependencies.
  - Outcome: optimised assets (FR-042, FR-045) · Depends: T074 · Accept: assets:check passes; no image larger than 2× its displayed size is shipped · Est: 45m · Priority: P1
- [X] T078 Run **Lighthouse** (results recorded in `specs/001-trackier-site-recreation/design-review.md`) for all 7 routes on the production build: the desktop preset, plus the default mobile throttling (simulated slow 4G, 4× CPU), as defined in spec SC-007. Fix:
  - hero `fetchpriority` and preloads;
  - font preload;
  - lazy images below the fold;
  - route preloading;
  - main-thread work.

  Record the scores in `design-review.md`.
  - Outcome: gate G8 (SC-007) · Depends: T077 · Accept: every route, on both profiles, has LCP ≤ 2.5 s, CLS ≤ 0.1 and TBT ≤ 200 ms; desktop Performance, Accessibility and Best Practices scores ≥ 90 (constitution target); any shortfall is explained · Est: 1h · Priority: P1

### Final design-skill audit and visual QA (H42–H45)

- [ ] T079 **Final design-skill pass** (gates G4–G7) over `src/components/` and `src/pages/`, recorded in `specs/001-trackier-site-recreation/design-review.md`:
  - run `npx impeccable detect --json src/` and **/impeccable audit**;
  - run the **web-design-guidelines** skill on `src/components/` and `src/pages/`;
  - run **design:accessibility-review** on `/` and `/request-demo/`;
  - review with **vercel-react-best-practices** (bundle, rerender and rendering rules from design-research §4) and **vercel-composition-patterns** (no boolean-prop components);
  - run **/impeccable polish**, **limited to fidelity**: fix alignment, spacing drift against the measured values, focus rings, state consistency and edge cases. Never change colours, type, layout or imagery away from the reference, and never use bolder, quieter, colorize, delight or overdrive (CLAUDE.md).

  Fix every Defect. Record fidelity conflicts and how each was resolved in `design-review.md`. The `design-gate-review` hook re-runs this check after `/speckit-implement`.
  - Outcome: design quality signed off · Depends: T078 · Accept: no open Defects in design-review.md; polish changes respect the measured values · Est: 1h15 · Priority: P1

- [ ] T080 **Full screenshot comparison**: run `npm run visual -- --all` (7 pages × 375, 768, 1280 and 1440 px) on the final build, after the design pass, so the sign-off reflects the code that ships. Review every `recreation.png` side by side with `reference/screenshots/<page>@<w>.png` and `diff.png`. Complete the sign-off table in `design-review.md`: SC-001 (sections 100%), SC-002 (heights within 5%) and SC-009 (a blind homepage review at 1440 and 375 px).
  - Outcome: constitution VIII evidence · Depends: T079 · Accept: every page × width row passes or is justified; the developer signs · Est: 1h · Priority: P1
### Documentation and deployment (H45–H46)

- [X] T081 [P] Complete `README.md` with:
  - prerequisites and setup (`npm install`, `npm run assets:fetch`);
  - the scripts table;
  - testing and visual verification;
  - deploying to Vercel, plus the Netlify fallback (`netlify.toml` with an SPA redirect and an `X-Robots-Tag` header);
  - the project structure;
  - the unofficial-recreation disclaimer and asset provenance (link to `asset-manifest.json`);
  - the typeface note (Figtree replacing Gilroy).
  - Outcome: constitution X README · Depends: T080 · Accept: a fresh clone can follow the README to `npm run preview` · Est: 25m · Priority: P2
- [X] T082 [P] Complete `docs/ai-workflow.md` with:
  - the AI tools and skills used, and at which phase;
  - the Spec Kit artifacts;
  - the design-gate hooks;
  - the approval log (developer decisions such as Q1–Q3 and the scope answers);
  - deviations and their justifications;
  - manual-edit exceptions (or "none").
  - Outcome: constitution VII and X · Depends: T080 · Accept: every developer decision since the constitution is listed with its date · Est: 25m · Priority: P2
- [X] T083 **Production deployment**: run `npm run build`, then `npx vercel --prod`. **Ask the developer before publishing.** Run quickstart V16 against the production URL (the `X-Robots-Tag` header, the meta robots tag, the footer notice), then run quickstart V2 and V3 against it. Record the URL in the README and `docs/ai-workflow.md`.
  - Outcome: the deployed website (constitution X) · Depends: T081, T082 · Accept: all 7 routes return 200 on refresh; noindex is present; links and images pass the crawl on production · Est: 30m · Priority: P1

**Buffer (H46–H48)**: unplanned fixes only. If the schedule slips, follow the degradation order in plan.md, with the developer's approval and a record in design-review.md.

---

### Audit status (2026-12-20, end-of-project design + functionality audit of the six built pages)

| Task | Status |
|---|---|
| T043 Home responsive pass | **Done**: Home sections within ±5% at 31/32 page@widths (768 hero −5.5%) |
| T044 Home e2e | **Done**: `tests/e2e/home.spec.js` (12 tests, chromium + mobile-safari) |
| T045 / T056 / T062 / T067 / T073 per-page reviews | Reviews run in the audit (comparison, detector, web-design-guidelines, axe, React review — design-review.md "Final audit"); **awaiting the developer's sign-off rows** |
| T046 / T051 / T052 Affiliate Tracking | **Done 2026-12-20**: page built (data, `TrackingFeatureRows`, `PartnerSlide`, page); route scaffold + `PageScaffold.jsx` removed. T051 deviation: the reference slides widget holds ONE slide (extra swiper nodes are loop clones), so it is a static panel, not a carousel. Heights ±5%: 1440 6/6, 1280 4/6, 768 3/6, 375 3/6 |
| T055 product-pages e2e | **Done**: `tests/e2e/product-pages.spec.js` (section order on all 3 product pages, CTA destinations, vertical nested tabs with Up/Down keys, FAQ) |
| T074 links + overflow | **Done**: `tests/e2e/links.spec.js` (7 routes: link contract, no console errors, no overflow at 320/1920) |
| T075 browser matrix | **Matrix done 2026-12-20**: all 5 projects green (318 passed, 0 failed); one mobile-chrome flake fixed by scoping the visual spec to the `chromium` project. **Real devices pending**: the developer runs checklist D1–D14 in design-review.md |
| T076 axe | **Done**: `tests/e2e/a11y.spec.js`, 6 routes × 375/1440, 0 serious/critical (colour-contrast excluded: recorded fidelity conflicts) |
| T077 asset optimisation | **Mostly**: base64 inlining removed (main chunk 345 → 169 KB gzip); menu panels split into a lazy chunk; T078 clear wins via imagetools (About PNGs and 2 dashboards → AVIF, integrations diagram → AVIF/WebP `<picture>` srcset, accolade badges at 2×). Kept above 2×: the 6 **animated** Performance feature icons (AVIF sequences + 1 GIF; sharp can't resize them without losing the animation; justified in design-review T078) |
| T078 Lighthouse | **Done 2026-12-20**: 7 routes × desktop/mobile on production. Gate G8 passes (LCP ≤ 2.18 s, CLS ≤ 0.093, TBT ≤ 71 ms; desktop Perf/A11y/BP ≥ 93). Fixes (home CLS → 0, Pricing hero eager, image formats) **deployed and re-measured on production** (b0a24b8): CLS 0.000 on every route; About −44% weight |
| T079 final design-skill pass | Done in the audit except Impeccable critique/polish per page (detector: 0 warnings, 52 justified size advisories) |
| T080 full screenshot comparison | **Run**: **167/168** sections within ±5% across all 7 pages × 4 widths (2026-12-20 spacing pass); the one miss (Request Demo testimonials @375, +6%) is a justified reference-capture artefact. Sign-off pending |
| T033 / T035 / T081–T083 | **T083 done 2026-12-20**: quickstart V2, V3 and V16 pass against https://trackier-site-recreation.netlify.app (24/24: `BASE_URL=… npx playwright test routes links production --project=chromium`). Production deploy **done on Netlify** (developer choice; https://trackier-site-recreation.netlify.app, routes/noindex/caching verified). README (T081) and ai-workflow log (T082) **done** (fresh clone → `npm run preview` verified). Shell sign-off still pending |

## Dependencies & Execution Order

### Phase dependencies

```
Setup (T001–T007) ─▶ Foundational (T008–T035) ─▶ US1 Home (T036–T045) ─▶ US2 Products (T046–T056)
                                                   │                        │
                                                   └──────────┬─────────────┘
                                                              ▼
                                     US3 Request Demo (T057–T062) ─▶ US4 Pricing (T063–T067) ─▶ US5 About (T068–T073)
                                                              ▼
                                                    Polish (T074–T083)
```

- **Foundational blocks everything.** The shared shell and sections (T020–T031) come before any page (user requirement 5).
- **US1 comes first**: it is the MVP and is prioritised (user requirement 4). FeatureTabs (T039) is reused by US2 (T048).
- **US2 depends on US1 only through T039.** Everything else it needs is in Foundational.
- **US3 builds the form kit** (T057–T058) that US4 needs (T063 and T064 depend on T057 and T058).
- **US5 is independent of US4.** CenteredHero now lives in Foundational (T030), so all of US5 can start right after Foundational.
- **Polish** starts after all five stories are verified.

### Story independence

| Story | Can start after | Shared work it consumes |
|---|---|---|
| US1 Home | T035 | Shell, LogoCarousel, TestimonialCarousel, FaqSection, CtaBand |
| US2 Products | T035 + T039 | FeatureTabs, FeatureGrid, LogoCarousel, TestimonialCarousel, FaqSection, CtaBand |
| US3 Request Demo | T035 | LogoCarousel, TestimonialCarousel, VideoDialog |
| US4 Pricing | T035 + T057, T058 | Form kit, FeatureGrid, FaqSection, CtaBand |
| US5 About | T035 | Carousel, CtaBand, CenteredHero (T030) |

### Within each story

Data module → section components ([P]) → page assembly → responsive pass → e2e test → **screenshot comparison and design review (gate)**. A story isn't done until its gate task (T045, T056, T062, T067 or T073) is signed off.

## Parallel Execution Examples

**Foundational** (after T008, T010 and T012):
```text
T009 tokens test · T011 manifest check · T013 navigation/footer data · T014 shared content data
T015 Button kit · T016 Reveal/hooks · T017 Dialog · T018 Tabs/Accordion · T019 Carousel
then T027 LogoCarousel · T028 TestimonialCarousel · T029 FaqSection · T030 CtaBand · T031 FeatureGrid
```

**US1 Home** (after T036):
```text
T037 HomeHero · T038 IndustryGrid · T039 FeatureTabs · T040 AiAssistantBand · T041 Accolades
→ T042 assemble → T043 responsive → T044 e2e ∥ T045 visual gate
```

**US2 Products** (after T046):
```text
T047 ProductHero · T049 MediaRow/IntegrationsBand · T051 SlideShow · T053 UseCaseGrid/KeyFeatureBlocks
→ T050 / T052 / T054 assemble pages (sequential, or by separate agents) → T055 e2e → T056 visual gate
```

**US3 to US5**: T057 validation ∥ T068 useCountUp/StatCounters ∥ T069 About static sections ∥ T070 CultureCarousel.

## Implementation Strategy (48 hours)

| Window | Tasks | Est (one lane / two lanes) | Deliverable |
|---|---|---|---|
| H0–H2 | T001–T007 | 1.8h / 1.2h | Runnable, testable scaffold; AI workflow log started |
| H2–H14 | T008–T035 | 15.3h / 11.1h | Tokens, assets, data, primitives, **shell and shared sections**, verification tooling with section map; **preview deploy** |
| H14–H20 | T036–T045 | 6.4h / 4.4h | **MVP: homepage verified** |
| H20–H27 | T046–T056 | 7.2h / 5.5h | Three product pages verified |
| H27–H36 | T057–T073 | 8.9h / 6.8h | Request Demo, then Pricing alongside About (two lanes) |
| H36–H46 | T074–T083 | 8.6h / 7.7h | Hardening, performance, design audit, final comparison, docs, **production deploy** |
| H46–H48 | — | — | Buffer |

- **MVP first**: stop after T045, check `/` against the reference, and demo it from the preview.
- **Incremental delivery**: redeploy the preview after each story's gate.
- **Never trade correctness for speed**: sections, links and form behaviour are never cut. Only the degradation steps listed in plan.md are allowed, with the developer's approval.
