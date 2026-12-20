# Implementation Plan: Trackier Website Recreation (Six Scope Items, Seven Pages)

**Branch**: `001-trackier-site-recreation` | **Date**: 2026-12-19 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-trackier-site-recreation/spec.md`, plus the design research from the `design-gate-plan` hook ([design-research.md](design-research.md)).

## Summary

The project builds a client-rendered React 19 + Vite 8 site that reproduces seven public trackier.com pages at their reference URLs:
- Home
- Performance Marketing Software
- Affiliate Tracking Software
- Affiliate Marketing Platform
- Pricing
- About Us
- Request Demo

**How it reproduces the reference**:
- **Styling**: Tailwind v4 `@theme` tokens generated from the measured [`/DESIGN.md`](../../DESIGN.md).
- **Typography**: Figtree instead of Gilroy, measured as the closest free match.
- **Content**: verbatim copy held in data modules.
- **Images**: the reference's own images, downloaded once and served as optimised copies.
- **Components**: one shared set (header and mega-menu, footer, carousel, tabs, accordion, dialog, forms), composed differently on each page.
- **Forms**: client-side demonstrations that apply the reference's own validation rules.

**How fidelity is proven**: the recreation is captured with the same headless-Chrome procedure as the 28 frozen reference screenshots, then compared automatically. Section heights must be within 5%, typography and colours are checked against `computed.json`, and pixel diffs are produced as a review aid. Each page also gets a manual side-by-side sign-off.

The schedule is time-boxed to **48 hours**.

## Technical Context

**Language/Version**: JavaScript (ES2023 modules, JSX). Node ≥ 22.12 (local 23.7).

**Primary Dependencies**: react 19.3, react-dom 19.3, react-router 8.5, tailwindcss 4.3 with @tailwindcss/vite, lucide-react 1.94, embla-carousel-react 8.6 with embla-carousel-autoplay, @fontsource-variable/figtree 5.3. Build: vite 8.4, @vitejs/plugin-react 6, vite-imagetools 12. **motion (Framer Motion) is not installed** (research R7).

**Storage**: None. Static data modules; no persistence (FR-034).

**Testing**:
- @playwright/test 1.66: e2e, link crawl and the browser matrix (Chromium, Firefox, WebKit, Mobile Safari and Mobile Chrome emulation).
- @axe-core/playwright 4.14: accessibility.
- pixelmatch 8 + pngjs 7: reference comparison.
- vitest 5 on jsdom 27.4 (changed from 31.3; Node compatibility, see research R14): validators and the wizard reducer.
- Lint: ESLint 9.39.5 (changed from 10; jsx-a11y peer support).
- Lighthouse: performance.

**Target Platform**: Static SPA on Vercel's CDN. Browsers: the latest Chrome, Safari, Firefox and Edge on desktop, plus Safari on iPhone and Chrome on Android (SC-010).

**Project Type**: Front-end web application (single project, no backend).

**Performance Goals**: LCP ≤ 2.5 s; CLS ≤ 0.1; visible response to input ≤ 200 ms; a simulated form submission reaches success in under 3 s (SC-005, SC-007).

**Constraints**:
- Reference fidelity comes first (constitution I).
- No runtime requests to trackier.com.
- No analytics.
- WCAG 2.1 AA wherever it doesn't change the look.
- Works at 320–1920 px with no horizontal overflow.
- 48-hour delivery.

**Scale/Scope**:
- 7 routes plus a 404 page
- about 40 distinct sections
- about 150 images
- 16 testimonials and about 90 logos
- 2 forms, including one two-step wizard

## Constitution Check (pre-research gate)

| # | Principle | How this plan complies | Status |
|---|---|---|---|
| I | Reference Fidelity | Tokens come only from measured values (DESIGN.md, computed.json). The copy is verbatim from the page dumps. The reference screenshots are a frozen baseline. The single typeface substitution was clarified and is recorded (FR-044). | ✅ |
| II | Design Excellence via installed skills | Each skill has a role at each phase (see "Design Skill Integration"). "Frontend Design" duties go to Impeccable (which superseded it) and vercel-composition-patterns, as the constitution specifies. | ✅ |
| III | Anti-AI-Slop | DESIGN.md "Don't" rules. `npx impeccable detect` runs as a gate. The Impeccable hook runs on every edit. No component library defaults. Lucide is limited to generic glyphs. | ✅ |
| IV | Engineering standards | Tokens live in `@theme`. Components are compound with explicit variants. Data lives in modules. Every dependency is justified (Complexity Tracking). Images are optimised by imagetools. | ✅ |
| V | Responsive fidelity | Measured breakpoints (≤767 and ≤1024). Each page is verified at 375, 768, 1280 and 1440 px, with overflow checks at 320 and 1920 px. The mobile menu switches at ≤1024 px, as on the reference. | ✅ |
| VI | Functional completeness | The routes and links contract forbids `#` links. Out-of-scope links go to trackier.com. Every interactive pattern has a Playwright test. | ✅ |
| VII | AI-first development | All code is generated through `/speckit-implement`. Approvals and deviations are logged in `docs/ai-workflow.md`. | ✅ |
| VIII | Verification before completion | The visual-verification contract has automated thresholds plus a manual sign-off in `design-review.md`, and each page is gated on it. | ✅ |
| IX | Scope control | Six scope items covering seven pages, approved by the developer on 2026-12-19 (spec FR-020 and FR-030). Nothing beyond the spec. | ✅ (justified in Complexity Tracking) |
| X | Delivery standards | README, `docs/ai-workflow.md`, a production build, a Vercel deployment, and the `noindex` recreation notice (Additional Constraints). | ✅ |
| — | Workflow gates | design-gate-plan done; design-gate-tasks, design-gate-implement and design-gate-review are scheduled through Spec Kit hooks. | ✅ |

**Result**: PASS. Nothing blocks the plan.

## Design System & Tokens

- **Source of truth**: [`/DESIGN.md`](../../DESIGN.md), Impeccable format, plus the sidecar [`/.impeccable/design.json`](../../.impeccable/design.json) for motion and breakpoints.
- **Raw evidence**: [`reference/measurements/computed.json`](reference/measurements/computed.json) and [`reference/screenshots/`](reference/screenshots/).
- **Token mapping**: [design-research.md §2](design-research.md#2-token-mapping-designmd--code), turned into `src/styles/tokens.css` (`@theme`):
  - 21 colours
  - 15 type roles, plus mobile sizes
  - 5 radii
  - the container widths
  - the 768 and 1025 px breakpoints
  - motion durations and stagger steps
- **Component inventory and variants**: [design-research.md §3](design-research.md#3-component-inventory--planned-react-components).
- **Typeface**: Figtree via `@fontsource-variable/figtree` (research R4).
- **Rule**: a raw hex or pixel value that duplicates a token is a defect. A value used only once may be written inline with a comment pointing to `computed.json`.

## Design Quality Gates

| Gate | When | Tool / skill | Pass condition |
|---|---|---|---|
| G1 Token fidelity | End of Phase 1 | Unit test that compares `tokens.css` with the DESIGN.md frontmatter | Every token is present with the same value |
| G2 Shell fidelity | End of Phase 2 | Visual-verification contract on the header and footer at 4 widths; keyboard and menu tests | Pass, and the preview deploy is live |
| G3 Per-page fidelity | Each page (Phases 3–5) | [contracts/visual-verification.md](contracts/visual-verification.md) | Section heights within 5% (or justified); typography and colours match; manual sign-off |
| G4 Interface guidelines | Each page and Phase 7 | `web-design-guidelines` skill on the changed UI files | No unaddressed findings |
| G5 Anti-slop | Continuous (hook) and Phase 7 | Impeccable hook; `npx impeccable detect src/` | Every finding fixed or justified under the fidelity rule |
| G6 Audit | Phase 7 | `/impeccable audit`; `@axe-core/playwright` | 0 critical or serious violations, apart from the recorded conflicts (design-research §6) |
| G7 React quality | Each page and Phase 7 | `vercel-react-best-practices`, `vercel-composition-patterns` review | No violations of the rules listed in design-research §4 |
| G8 Performance | Phase 7 | Lighthouse on the production build: the desktop preset, plus the default mobile throttling (slow 4G, 4× CPU), as defined in spec SC-007 | LCP ≤ 2.5 s, CLS ≤ 0.1 and TBT ≤ 200 ms on every route and both profiles; desktop Performance, Accessibility and Best Practices ≥ 90 (constitution target, shortfalls explained) |
| G9 Browser matrix | Phase 6 | Playwright projects plus manual checks on real devices | SC-010 met |

The `design-gate-review` hook runs G4–G7 after `/speckit-implement` and records the results in `design-review.md`. Known accessibility conflicts and their decisions are listed in [design-research.md §6](design-research.md#6-known-conflicts-fidelity-rule-in-claudemd-keep-the-look-fix-what-is-invisible-record-the-rest).

## Architecture

```
main.jsx ─▶ RouterProvider(router)
              └─ RootLayout  (SiteHeader[theme from route handle] · <Outlet/> · SiteFooter · ChatFab · VideoDialog provider · ScrollRestoration)
                   ├─ HomePage (eager)
                   ├─ PerformanceMarketingPage, AffiliateTrackingPage, AffiliatePlatformPage,
                   │  PricingPage, AboutPage, RequestDemoPage  (React.lazy, preloaded on link hover/focus)
                   └─ NotFoundPage   (errorElement per route: RouteError)
Page component = ordered list of section components fed by src/data/pages/<page>.js
Section components ─▶ ui/* primitives (Button, Carousel, Tabs, Accordion, Dialog, Reveal, Eyebrow, Card, Picture)
Forms ─▶ forms/* primitives + useFormState + lib/validation.js (pure)
```

- **Composition**:
  - Compound components: `MegaMenu.*`, `Tabs.*`, `Accordion.*`, `Carousel.*`, `Dialog`.
  - Explicit variants: `Button variant="green"`; `CtaBand tone="mint"`.
  - Children over render props.
- **State**:
  - Local UI state lives in each component.
  - The video dialog is opened through a small context (`useVideoDialog`).
  - The wizard uses `QuoteWizardProvider` (a reducer).
  - There is no global store.
- **Header theme**: each route's `handle: { headerTheme }` is read in `RootLayout`. Pages don't toggle classes on the DOM, unlike the reference script.
- **Errors**: each route has an `errorElement` (`RouteError`, which shows the header and footer plus a message), as the error-boundary rule requires.
- **Data**: `src/data/**` holds verbatim content. Components receive content as props and never hard-code copy.

## Project Structure

### Documentation (this feature)

```text
specs/001-trackier-site-recreation/
├── spec.md                 # Feature spec (clarified)
├── plan.md                 # This file
├── design-research.md      # design-gate-plan output (tokens, components, rules, conflicts)
├── research.md             # Phase 0 decisions R1–R15
├── data-model.md           # Content and form entities
├── quickstart.md           # Run and validation guide
├── contracts/
│   ├── routes.md           # Routes, titles and link rules
│   ├── forms.md            # Fields, validators, messages and states
│   └── visual-verification.md  # Screenshot comparison procedure and thresholds
├── research/               # page-inventory.md, page-dumps/, tools/ (capture, font match, outline)
├── reference/              # Frozen baseline: screenshots/ (28 PNG), measurements/computed.json
├── checklists/requirements.md
├── visual-diff/            # Generated per page and width during verification (git-ignored apart from report.json)
├── design-review.md        # Written by design-gate-review and the per-page sign-offs
└── tasks.md                # /speckit-tasks output (not created here)
```

### Source Code (repository root)

```text
index.html                      # lang="en", robots noindex, preload Figtree 700/500
vite.config.js                  # react(), tailwindcss(), imagetools()
vercel.json                     # SPA rewrite, X-Robots-Tag noindex, asset cache headers
eslint.config.js
playwright.config.js            # projects: chromium, firefox, webkit, mobile-safari, mobile-chrome
vitest.config.js
package.json
README.md                       # Setup, scripts, deploy, Netlify fallback (Principle X)
docs/
└── ai-workflow.md              # AI-assisted workflow log (Principle VII, X)
public/
├── robots.txt                  # Disallow: /
└── favicon.*                   # From the reference
scripts/
├── fetch-assets.mjs            # Download in-scope images → src/assets + asset-manifest.json (FR-045)
├── capture-recreation.mjs      # Same procedure as research/tools/capture.mjs, against vite preview
├── compare-screenshots.mjs     # pixelmatch diff + section-height report → visual-diff/
└── check-manifest.mjs          # Every asset has provenance, and no entry is orphaned
src/
├── main.jsx
├── App.jsx                     # RouterProvider + router definition (routes from contracts/routes.md)
├── assets/
│   ├── asset-manifest.json
│   ├── shared/                 # logo, footer badges, logos/, testimonials/, mascots, menu icons
│   ├── home/ performance/ affiliate-tracking/ affiliate-platform/ pricing/ about/ request-demo/
├── components/
│   ├── layout/                 # RootLayout, SiteHeader, SiteFooter, RouteError, Container
│   ├── navigation/             # MegaMenu (compound), DropdownMenu, MobileNav, NavLink (internal/reference/third-party)
│   ├── sections/
│   │   ├── hero/               # HomeHero (RotatingWord), ProductHero, CenteredHero
│   │   ├── LogoCarousel, IndustryGrid, FeatureTabs, AiAssistantBand, Accolades,
│   │   ├── TestimonialCarousel, CtaBand, FaqSection, FeatureGrid, MediaRow, IntegrationsBand,
│   │   ├── UseCaseGrid, SlideShow, StatCounters, LeaderList, MilestoneTimeline,
│   │   └── CultureCarousel, WhyChooseList, VideoDialog
│   ├── forms/                  # Field, TextInput, Select, PhoneInput, RadioGroup, CheckboxDropdown,
│   │                           # Consent, ErrorSummary, SubmitButton, DemoNotice,
│   │                           # DemoRequestForm, QuoteWizard (+ QuoteWizardProvider)
│   └── ui/                     # Button, Eyebrow, Card, Picture, Carousel (compound), Tabs (compound),
│                               # Accordion (compound), Dialog, Reveal, ChatFab, ExternalHint
├── pages/                      # HomePage, PerformanceMarketingPage, AffiliateTrackingPage,
│                               # AffiliatePlatformPage, PricingPage, AboutPage, RequestDemoPage, NotFoundPage
├── hooks/                      # useReducedMotion, useInView, useMediaQuery, useCountUp,
│                               # useRotatingWord, useFormState, useVideoDialog, useScrollLock
├── data/                       # types.js, navigation.js, footer.js, testimonials.js, logos.js, faqs.js,
│                               # accolades.js, countries.js, pages/{home,performance,affiliate-tracking,
│                               # affiliate-platform,pricing,about,request-demo}.js
├── lib/                        # validation.js, links.js (normalise reference URLs → internal/reference)
└── styles/                     # tokens.css (@theme), base.css, animations.css, index.css
tests/
├── e2e/                        # routes, links, navigation, home, product-pages, pricing, about,
│                               # request-demo, a11y (axe), overflow
├── unit/                       # validation.test.js, quoteWizardReducer.test.js, countUp.test.js, tokens.test.js
└── visual/                     # visual.spec.js (runs capture + compare per page × width)
```

**Structure decision**: a single front-end project, following the developer's suggested layout with these additions:
- `lib/` for pure helpers;
- `scripts/` for the asset and verification tooling;
- `tests/` for the test suites;
- `docs/` for the deliverables;
- `sections/hero/`, because the three hero types differ in composition.

## Asset Strategy

1. **Fetch once** (`npm run assets:fetch`).
   - The script reads every `[IMG:…]` URL from the 7 page dumps, plus the header, footer, menu and popup images.
   - It downloads each file to `src/assets/<area>/` using a kebab-case name based on its role, e.g. `home/hero-dashboard.avif`, `shared/logos/pepperfry.avif`.
   - It writes `asset-manifest.json` (data-model.md).
   - Duplicate URLs are stored once, under `shared/`.
2. **Import, never hotlink.** Images are imported in data modules.
   - Large raster images use imagetools for AVIF/WebP `srcset`s at 1×/2× for their displayed size.
   - SVGs and small logos are imported as-is.
   - Each image's aspect ratio comes from its intrinsic `width` and `height`.
3. **Prefer reference originals**: real dashboards, illustrations and mascots. No generated or placeholder images (constitution III).
4. **Check the manifest**: `npm run assets:check` fails if a file has no recorded source, or if any runtime URL points to `trackier.com/wp-content`.
5. **Video**: the Vimeo iframe (1163162254) is created only when the dialog opens. If it fails to load, the dialog shows a link (edge case "Missing third-party media").

## Prerequisites to Confirm at H0 (/speckit-analyze M5)

| Prerequisite | Needed by | If unavailable |
|---|---|---|
| Node ≥ 22.12, npm, Google Chrome | All phases; capture scripts | Blocker. Install before H0 |
| Network access to npm, trackier.com (asset fetch, comparison), `npx impeccable` (downloads its engine) and `npx lighthouse` | T001, T010, T079, T078 | Run from a networked machine |
| A Vercel account and `npx vercel login` | T035, T083 | Netlify CLI with the documented `netlify.toml`, recorded as a deviation |
| A real iPhone (Safari) and Android phone (Chrome) | T075 | Playwright device emulation only, plus a recorded deviation, or a cloud device service if the developer has one |
| A second agent lane for `[P]` tasks (for example a Claude Code subagent in a worktree) | Schedule | Degradation order from H0 (see below) |
| The developer, available at sign-off points (shell, each page, deploys) | T033, T045, T056, T062, T067, T073, T080, T035, T083 | Gates wait; the schedule slips |

## Implementation Phases & 48-Hour Schedule

Hours are elapsed working hours from H0. Each phase ends in a checkpoint, and nothing in the next phase starts until that checkpoint passes.

**Re-timed 2026-12-20** after `/speckit-analyze` (H6), using per-task estimates in tasks.md:
- **One-lane estimate**: about 48 hours.
- **Two-lane estimate** (`[P]` tasks run as two concurrent agent lanes): about 37 hours, which leaves slack inside each window plus the H46–H48 buffer.
- **The second lane is a scheduling prerequisite.** With one lane, apply the degradation order from H0, with the developer's approval.
- **Shared sections** (LogoCarousel, TestimonialCarousel, FaqSection, CtaBand with CenteredHero, FeatureGrid) are built in Phase 2, before any page.

The developer's seven phases are kept, with two adaptations:
- **Phase 5 builds Request Demo, not Contact.** Contact was scoped out in the spec (FR-030).
- **Responsive work is built into every page** (Phases 3–5), not added afterwards. Phase 6 becomes cross-browser and interaction hardening. Deferring responsive work would force rework on every page and break the per-page verification gate (constitution V and VIII).

| Phase | Hours | Scope | Exit checkpoint |
|---|---|---|---|
| **1. Foundation and tokens** | H0–H8 | Vite + React + Tailwind v4 scaffold; ESLint (jsx-a11y), Vitest and Playwright configs; `tokens.css` from DESIGN.md; Figtree; `base.css` and `animations.css`; router with 7 lazy routes, 404 and RootLayout; `fetch-assets` run and manifest checked; data modules started (navigation, footer, shared sets); ui primitives: Button, Eyebrow, Picture, Reveal, Container; `capture-recreation` and `compare-screenshots` scripts working on a stub page | G1 passes; `npm run build` passes; assets fetched with a full manifest |
| **2. Header, navigation, footer and shared sections** | H8–H14 | SiteHeader (onDark/onLight; CTAs hidden ≤1024 px); MegaMenu (1320 px panel; hover + click + keyboard; fadeIn); 365 px dropdowns; MobileNav (≤1024 px; compact dropdown; no scroll lock); SiteFooter with recreation notice; ChatFab + Dialog; VideoDialog; NavLink with link rules; `vercel.json`; **preview deploy** | G2: header and footer match at 4 widths; menu keyboard tests pass; the preview URL works with deep links |
| **3. Homepage** | H14–H20 | HomeHero + RotatingWord; IndustryGrid; FeatureTabs (tabs → accordion ≤767); AiAssistantBand; Accolades (ratings, badges, vertical TestimonialCarousel); CtaBand "Curious to See"; composes the shared LogoCarousel, TestimonialCarousel, CtaBand and FaqSection from Phase 2 | G3 for `/` at 4 widths; US1 e2e tests pass |
| **4. Product pages** | H20–H27 | Performance (ProductHero, value strip, nested FeatureTabs, testimonials, FeatureGrid, MediaRow ×4, IntegrationsBand, final CTA with image carousel); Affiliate Tracking (5 blocks, SlideShow partner management, customers band, CTA band, FAQ); Affiliate Platform (UseCaseGrid, key-feature blocks, whitepaper promo, teams band, FAQ) | G3 for all 3 routes; US2 e2e tests pass |
| **5. Request Demo, Pricing, About** | H27–H36 | Pricing (CenteredHero, QuoteWizard step 1 → 2 → success, trial band, 12-item FeatureGrid, FAQ, "Still Comparing" CtaBand); About (LeaderList, StatCounters, CultureCarousel, innovation text, MilestoneTimeline, WhyChooseList, Join Us); Request Demo (hero copy + DemoRequestForm + logo strip + horizontal testimonials); chat-popup content capture | G3 for all 3 routes; US3, US4 and US5 e2e tests pass; form unit tests pass |
| **6. Cross-browser and interaction hardening** | H36–H40 | Playwright matrix (Firefox, WebKit, Mobile Safari, Mobile Chrome); real-device check on iPhone Safari and Android Chrome; reduced motion everywhere; focus order and visible focus; scroll lock; resizing across breakpoints with menus open; overflow at 320 and 1920 px | G9 passes; the edge cases in the spec are all tested |
| **7. Visual QA, performance and deployment** | H40–H46 | Full visual-verification run for 7 pages × 4 widths, with `design-review.md` signed; `web-design-guidelines`; `/impeccable audit` + `detect`; axe; React review; Lighthouse; fixes; README; `docs/ai-workflow.md`; **production deploy** | G4–G8 pass; every SC-001 to SC-010 is evidenced; the deployed URL is live |
| Buffer | H46–H48 | Unplanned fixes only | — |

**Parallel work for AI agents**:
- Within a phase, sections that touch different files can be built in parallel (marked [P] in tasks.md).
- The data modules for a page can be prepared while its sections are being built.

**If the schedule slips** (degradation order from research R15, each step needing the developer's approval and recorded in `design-review.md`):
1. Make entrance animations static.
2. Show the culture carousel's first slide statically.

Sections, links and form behaviour are never dropped.

## Design Skill Integration (who does what, and when)

| Phase | Skill | Concrete use |
|---|---|---|
| 1 | **ui-ux-pro-max** | `search.py --stack react` and `--stack html-tailwind` for the token structure, `@theme` naming and semantic utilities. Not used for picking a look. |
| 1–5 | **Impeccable** | Load the project context and `reference/craft-floor.md` before the first UI edit (design-gate-implement). The hook checks every Edit/Write. `/impeccable critique` on each finished page. `/impeccable polish` only within fidelity. |
| 1–5 | **vercel-composition-patterns** | Compound components (MegaMenu, Tabs, Accordion, Carousel); explicit variants (Button, CtaBand, hero types); lifted wizard state |
| 1–7 | **vercel-react-best-practices** | Lazy routes, preload on hover, deferring third parties (Vimeo), resource hints, passive listeners, no inline components, ternary conditionals |
| 2–5 | **ui-ux-pro-max** (`--domain ux`) | Menu keyboard behaviour, form error summary, carousel pausing, reduced motion, focus visibility |
| 3–7 | **web-design-guidelines** | Review of each page's UI files once the page is done, and of everything in Phase 7 |
| 6–7 | **webapp-testing**, replaced by Playwright (JS) | The browser matrix and captures, using the project's own Playwright (research R12) |
| 7 | **Impeccable** `audit` and `detect`; `design:accessibility-review` | Final audit (G5, G6) |
| — | vercel-react-view-transitions | Not used: the spec has no route or state transitions |
| — | "Frontend Design" (from the brief) | Not installed. Impeccable, which grew out of it, plus composition patterns cover its role (constitution II) |

## Testing Strategy

| Layer | Tool | Covers |
|---|---|---|
| Unit | Vitest | Validators (work email with blocklist and website exception, phone, website); wizard reducer (step gating, Back keeps answers); count-up maths; token parity (G1) |
| E2E: routes and links | Playwright | Every route renders, title is right, direct-load and refresh work; crawl finds 0 broken internal links, 0 broken images, 0 `#` links; out-of-scope links point to trackier.com (SC-003) |
| E2E: interactions | Playwright | Mega-menu (hover, click, keyboard, Escape, outside click); MobileNav; tabs (arrow keys) and accordion; carousels (dots, pause, reduced motion); video dialog (focus trap and return); counters; forms (empty, invalid and valid paths, single submission, success notice) (SC-004, SC-005) |
| Accessibility | @axe-core/playwright | Each page at 375 and 1440 px: 0 critical or serious violations, apart from the recorded conflicts (SC-006) |
| Visual | capture-recreation + compare-screenshots | [contracts/visual-verification.md](contracts/visual-verification.md): 7 pages × 4 widths (SC-002, SC-001) |
| Overflow | Playwright | 320, 375, 768, 1024, 1280, 1440 and 1920 px: `scrollWidth === innerWidth` (SC-008) |
| Browser matrix | Playwright projects + manual | Chromium, Firefox, WebKit, Mobile Safari and Mobile Chrome emulation; real iPhone Safari and Android Chrome checks logged (SC-010) |
| Performance | Lighthouse on `vite preview` and the deployed URL | LCP, CLS and TBT per page (SC-007) |
| Design audit | Impeccable, web-design-guidelines, React skills | G4–G7, logged in `design-review.md` |

Tests for each user story are written alongside that story's phase, not at the end.

## Deployment Approach

- **Host**: Vercel, static Vite preset. Build command `npm run build`, output directory `dist`.
- **`vercel.json`**:
  - rewrites `/(.*)` to `/index.html` (SPA deep links);
  - sends the header `X-Robots-Tag: noindex, nofollow` on every path;
  - sets `Cache-Control: public, max-age=31536000, immutable` on `/assets/(.*)`.
- **Releases**:
  - preview deploy at the end of Phase 2 (checkpoint G2);
  - production deploy in Phase 7, after G4–G8.
- **Robots**: `public/robots.txt` disallows all paths, alongside the meta and header noindex (FR-043).
- **Fallback**: the README documents a `netlify.toml` with the same SPA redirect and headers.
- **Approval**: deploying publishes the site, so the developer runs it or explicitly approves it.

## Constitution Check (post-design re-evaluation)

All ten principles still pass after Phase 1 design. Design changes since the pre-research check:

- **Embla and vite-imagetools added (IV)**: both justified in Complexity Tracking.
- **Framer Motion not installed (IV)**: fewer dependencies than the brief allowed, so this strengthens compliance.
- **Phase 6 redefined (V, VIII)**: responsive work moves into each page phase. This strengthens the per-page verification gate.
- **Work-email validation**: the reference's own rules, reproduced (I).
- **Demonstration notice**: no data leaves the browser (Additional Constraints).

**Result**: PASS.

## Complexity Tracking

| Item | Why needed | Simpler alternative rejected because |
|---|---|---|
| Seven pages against "six pages" (Principle IX) | The developer chose both affiliate pages as one scope item (spec FR-020, 2026-12-19) | Recreating one affiliate page would drop topics the developer asked for |
| `embla-carousel-react` + autoplay plugin | Four carousel kinds, one of them vertical and looping, with autoplay and pause; about 7 kB | A custom engine is too risky for 48 hours; Swiper and Slick are heavier and bring their own themes |
| `vite-imagetools` | Responsive AVIF/WebP for about 20 large images, needed for the LCP and CLS targets | Converting by hand is error-prone; using only the originals misses the speed targets |
| `@fontsource-variable/figtree` | A self-hosted OFL font with no third-party request | The Google Fonts CDN adds a connection and a privacy surface |
| Visual-comparison scripts (pixelmatch, pngjs) | Constitution VIII needs proof against the reference, which no service provides | Playwright's built-in snapshots only compare the site with itself |
