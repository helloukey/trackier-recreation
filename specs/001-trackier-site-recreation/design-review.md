# Design Review: Trackier Website Recreation

Written by the `design-gate-review` hook (after `/speckit-implement`) and by the per-page sign-off tasks. A page or phase is done only when no **Defect** remains open.

## Accepted global deviations

These are recorded once and are not re-justified on every page:

| Deviation | Spec / decision |
|---|---|
| Figtree (SIL OFL) replaces the commercial Gilroy; text widths are within 0.8%, x-height 1.000× | FR-044, clarification Q1 |
| Footer recreation notice, plus `noindex` | FR-043, constitution "Recreation integrity" |
| reCAPTCHA omitted from Request Demo | FR-031 |
| Carousels paused on slide 1 and the hero word fixed to "Brands" at capture time | contracts/visual-verification.md |
| Reference contrast kept: pink links 3.13:1, white on green 1.8:1, white on pink 3.13:1, blue on ice 3.97:1 | design-research §6 (default decision 2026-12-20; developer may override) |
| Eyebrow labels above hero headings (Impeccable's craft floor bans them by default); the reference uses them on every hero | CLAUDE.md fidelity rule |
| 💬 emoji on the chat button (the craft floor discourages emoji as icons); it is reference-exact | CLAUDE.md fidelity rule |

---

## Phase 1: Foundation (2026-12-20)

**Scope**: T001–T009, T012, T015–T020. Covers setup, configuration, design tokens, typography, colour, breakpoints, link rules, UI building blocks and routing. Pages are route shells only, so there is no page fidelity to compare yet.

### Checks run

| # | Check | Tool | Result |
|---|---|---|---|
| 1 | Anti-pattern scan | `impeccable detect --json src/` (plugin engine 4.13.16) | 1 finding → fixed → **0 findings** |
| 2 | Interface guidelines | `web-design-guidelines` rules (references/command.md) on `src/components/**`, `src/pages/**`, `src/styles/**`, `index.html` | 5 findings → 4 fixed, 1 fidelity conflict, 1 justified (see table) |
| 3 | Technical audit | `/impeccable audit` procedure (reference/audit.md) | **17/20 (Good)** before fixes; the accessibility issue was then fixed |
| 4 | React quality | vercel-react-best-practices, vercel-composition-patterns | No defects; 1 minor note |
| 5 | Visual fidelity | Headless Chrome (`scripts/verify-foundation.mjs`, 49 checks) plus a by-eye review of the `/__kit/` render at 1440 and 375 px | **49/49**; no page comparisons yet (T033 onward) |
| — | Lint, unit, build, smoke | ESLint 9, Vitest (62 tests), `vite build`, Playwright (chromium = installed Chrome) | All pass |

### Audit health score (Impeccable)

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | 3 → 4 after fixes | The global reduced-motion rule set every transition to 0.01 ms; it now removes motion only. A skip link was added |
| 2 | Performance | 3 | Main bundle 102 KB gzipped (React DOM + Router); routes split; Figtree preloaded; measured CLS on cold load is 0 |
| 3 | Theming | 3 | Tokens are enforced: default palette, scale and breakpoints are reset, and a parity test checks DESIGN.md. The dialog backdrop (50% black) is not yet measured |
| 4 | Responsive design | 4 | Switches at 767/768 and 1024/1025 verified; no overflow at 320 or 1920 px; mobile type and button sizes match the reference |
| 5 | Implementation integrity | 4 | Detector clean; measured variants only; no invented content |
| | **Total** | **17/20 → 18/20** | Good → Excellent band after fixes |

### Findings

| Source | Finding | Classification | Action |
|---|---|---|---|
| impeccable detect | `Figtree Fallback` is not declared in DESIGN.md typography (`src/styles/base.css`) | Defect (documentation drift) | **Fixed**: every typography role in DESIGN.md now lists `Figtree, Figtree Fallback, system-ui, sans-serif`, with the measured overrides documented |
| web-design-guidelines | `transition: all` on Button (`src/components/ui/Button.jsx`) | Defect (an invisible fix is possible) | **Fixed**: transitions now list `color`, `background-color` and `border-color`; the 0.3s / 0.4s reference timing is kept |
| web-design-guidelines | Modal lacks `overscroll-behavior: contain` (`src/components/ui/Dialog.jsx`) | Defect (invisible) | **Fixed**: `overscroll-contain` |
| web-design-guidelines | No skip link to main content (`src/components/layout/RootLayout.jsx`) | Defect (WCAG 2.4.1; invisible at rest) | **Fixed**: the skip link is hidden until focused and moves focus to `<main>`. Verified by keyboard: hidden at rest, 157×51 px on Tab, Enter focuses `#main` |
| web-design-guidelines | No `touch-action: manipulation` | Defect (invisible) | **Fixed** in `src/styles/base.css` for links, buttons and tabs |
| web-design-guidelines | Buttons and links need a `hover:` state; many variants have none | **Fidelity conflict** | Kept: `states.json` records **no** hover change for those reference elements (FR-025: elements with no recorded change must not gain hover effects). Focus feedback uses the reference's own focus style everywhere |
| web-design-guidelines | Auto-advancing carousels (>5 s) need a pause control (WCAG 2.2.2) | **Fidelity conflict** (would add visible UI) | Invisible mitigations in `ui/Carousel`: pause on hover, on focus within and when off-screen; no autoplay under reduced motion; live region off while autoplaying. The developer decides whether to add a visible pause control. Revisit at T027/T028 |
| web-design-guidelines | `focus:outline-none` on `<main>` | Justified | `<main>` receives only programmatic focus from the skip link, so a ring around the whole page would be noise. Interactive elements keep the reference focus style |
| Impeccable audit | Global reduced-motion rule zeroed all transitions, removing harmless colour feedback | Defect | **Fixed**: under reduced motion only animations and `[data-motion]` movement transitions (the accordion height slide) are removed, matching the reference's `.animated{animation:none}` |
| Skip-link verification | My custom `.sr-only` used legacy `clip`, so Tailwind's `focus:not-sr-only` could not reveal the link | Defect | **Fixed**: removed the duplicate; Tailwind v4's `sr-only` is used |
| Phase 1 verification | Learn More button 34 px tall; reference 36 px | Defect (fidelity) | **Fixed**: `min-h-9` (36 px), re-verified |
| Kit render review | Inner-page H1 stayed at 62 px on mobile | Defect (missing token) | **Fixed**: `--text-page-display-sm: 36px`, from the clean re-measurement (Affiliate Tracking 32 px and Affiliate Platform 38 px are set per page) |
| React review | Tabs and Accordion context values are recreated each render | Note | Cheap at current size. Memoise only if profiling shows a cost (`rerender-memo`: measured, not blanket) |
| Kit render review | `captureBeyondViewport` full-page screenshots rendered text at mobile sizes on the kit page although computed styles were correct | **Tooling defect** affecting verification | Logged in tasks.md T032: use full-height-viewport capture for the recreation; re-validate the 28 reference screenshots before any G3 gate |

### Data incident (resolved)

`reference/measurements/computed.json` held cross-page data for some page/width pairs (for example `pricing@1440` contained homepage headings). The cause was two capture processes run concurrently on the same Chrome debugging port during the plan phase. **Resolved 2026-12-20**: all 28 page/width pairs were re-measured in one clean run, and every entry's URL and H1 matches its page. The corrupted copy is kept outside the repo. The reference **screenshots** were unaffected (taken earlier by a single clean run), but they still need the T032 capture-method re-validation.

### Responsive and state verification (Phase 1 foundation)

| Check | 320 | 375 | 767 | 768 | 1024 | 1025 | 1440 | 1920 |
|---|---|---|---|---|---|---|---|---|
| Breakpoint switch (mobile / tablet / desktop) | — | ✓ mobile | ✓ mobile | ✓ tablet | ✓ tablet | ✓ desktop | ✓ desktop | — |
| No horizontal overflow (`/`, `/pricing/`, 404) | ✓ | — | — | — | — | — | — | ✓ |
| Type roles (hero 68/38, showcase 60/45, split 42/28, section 36/30, page 62/36) | — | ✓ | — | — | — | — | ✓ | — |
| Buttons (graphite, headerDemo, learnMore) match the measured size, colour and radius | — | ✓ 16 px text | — | — | — | — | ✓ | — |

States verified:
- header Request Demo and hero Book a Demo hover, exactly as in `states.json`;
- focus-visible (2 px black, 2 px offset, 4 px white ring);
- tabs (Arrow keys);
- accordion (first open, single mode, collapsed panels inert);
- dialog (modal, scroll lock, Escape closes and returns focus);
- carousel ARIA;
- reduced motion (no reveal, no autoplay);
- CLS 0 on a cold load.

### Gate result

**PASS: no open Defects.** Two fidelity conflicts are recorded (missing reference hover states; carousel pause control) for the developer's awareness.

### Follow-ups

- **T026**: measure the reference's dialog backdrop colour and opacity (it is currently 50% black).
- **T027 / T028**: carousel pause control decision (fidelity conflict above). Hit areas for carousel dots must be at least 24×24 px even if the visible dot is smaller.
- **T032**: capture-method re-validation (see the findings table).
- **T024**: the header Free Trial hover on light-theme pages was not measured. `headerTrialOnLight` has no hover until it is captured.
- **Performance phase (T077/T078)**: check whether the 102 KB gzipped main bundle can be reduced (React Router data APIs, React DOM). The target is LCP ≤ 2.5 s on Lighthouse mobile.

---

## Phase 2: Shared components, verification tooling and shell gate G2 (2026-12-20)

**Scope**: T010–T034 (T035, the preview deploy, waits for the developer). Sources: `visual-diff/shell/report.json`, `visual-diff/shell/*.png` (reference on top, recreation below), `.impeccable/critique/2026-12-20T04-32-23Z__src-components-layout-siteheader-jsx.md`.

### T032: visual-verification tooling

| Item | Result |
|---|---|
| (a) Capture method | `scripts/capture-recreation.mjs` resizes the viewport to the document height and takes a normal viewport screenshot (no `captureBeyondViewport`/`fullPage`). Fixed elements are pinned where they sit in the first viewport, as in the reference's full-page capture. `vhSections` is recorded per capture: none so far. Carousels on slide 1 and the hero word on "Brands" come from `reducedMotion: 'reduce'` (no test hooks in the app). |
| (b) Reference re-validation | `npm run visual:validate-reference`: **28/28 pass**. PNG height equals `docH` on every page@width; the H1 and first two H2s render with a glyph band 0.74–1.00 × their measured font size (a mobile-size render would be ≈0.45). |
| (c) Re-capture | **Not needed**: no reference screenshot was affected. |
| Section map | `reference/section-map.json` (`npm run visual:map`): 7 pages × 4 widths, 46 inventory ids, every reference `sections[]` index mapped (0 ignored), expected headings verified at all 28 page@widths. Entries pair one or more inventory ids with one or more reference indices (both summed), because the reference often wraps several inventory sections in one container (e.g. Affiliate Platform intro + use cases + key features). This file is now the canonical list of `data-section` ids for the non-Home pages. |
| Reports | `npm run visual -- --page <id> | --all [--width w]` writes `visual-diff/<page>@<w>/{recreation.png, diff.png, report.json}`: section heights vs the map (±5%), order vs inventory, heading text + level, heading/paragraph type, states.json hover (mapped to recreation selectors; reference-measurement artefacts overridden with cited evidence), overflow at 320/1920, page errors. Pixel mismatch is information only. Accept run on the stub homepage: **8/8 sections fail as expected** (no `data-section` yet), overflow passes, shell hovers pass. |
| Regression gate | `tests/visual/visual.spec.js` (chromium): order + heights for every built page at 4 widths, overflow for all 7 routes. Scaffold routes are skipped with a reason. |

**Reference-measurement corrections found by the tooling** (evidence-based, recorded so they are not re-litigated):
- `states.json` hover `nav-title` records no change because it measured the title container; the reference CSS (`hoverRules['/']['nav-title']`: `.e-n-menu-title:hover .e-n-menu-title-text { color: rgb(255, 80, 126) !important }`) turns the text pink. The recreation's pink hover is correct.
- `states.json` hover keys `header-request-demo` / `header-free-trial` are swapped relative to their labels (index 0 in the reference DOM is the outline Free Trial). Mapped by the properties that change.
- shell.json has no 1280 footer; Pricing (no gap above its footer) gives it: 537 px. Pricing-derived heights equal shell.json exactly at 375/768/1440 (asserted in `scripts/compare-shell.mjs`).

### T033: shell gate G2

**Header and footer regions** (`npm run visual:shell`; footer compared without the 26 px recreation notice, 44 px at 375 where it wraps):

| Region | 375 | 768 | 1280 | 1440 |
|---|---|---|---|---|
| Header `/` | 64/64 ✓ (0.04% px) | 64/64 ✓ (0.02%) | 83/83 ✓ | 83/83 ✓ |
| Header `/pricing/` | 64/64 ✓ | 64/64 ✓ | 83/83 ✓ | 83/83 ✓ |
| Footer `/` | 1850/1854 ✓ (−0.2%) | 929/929 ✓ | 537/537 ✓ | 513/513 ✓ |
| Footer `/pricing/` | 1850/1854 ✓ (−0.2%) | 929/929 ✓ | 537/537 ✓ | 513/513 ✓ |

States compared side by side with `reference/states/`: Platform mega-menu, Resources and Why Trackier dropdowns at 1440; mobile closed/open/Platform at 375 and 768; chat dialog at 1440. Layout, groups, labels, icons and link counts (14/9/7) match.

**Findings** (critique F-numbers; web-design-guidelines = WDG):

| Source | Finding | Classification | Action |
|---|---|---|---|
| Visual (F1) | Footer social glyphs 11 px; reference 17 px (shell.json `social.icon`) | Defect (fidelity) | **Fixed**: padding removed |
| Visual (F2) | Footer box model: rules inset 10 px; columns 242 px of content vs 232; 1280 layout wrong | Defect (fidelity) | **Fixed**: 10 px outer gutter around a ≤1320 px box with edge-to-edge rules; columns 10/20 px padding (262/232 at 1440, 250/220 at 1280); 40 px to the legal rule. Same label wraps as the reference at 1280 and 1440 |
| Visual (F3) | Mobile toggle icon at the right of its 44 px hit area; reference at the left (x321 @375, x714 @768) | Defect (fidelity) | **Fixed**: header pixel mismatch 1.49% → 0.04% |
| Visual (F4) | Mobile Platform card radius 22 px; reference ≈10 px (pixel-measured) | Defect (fidelity) | **Fixed**: `rounded-tag` |
| Visual (F5) | Chat dialog: white 640 px card; reference = transparent 640 px box (shadow) holding a 620 px `rgb(244,246,248)` card, ≈10 px radius | Defect (fidelity) | **Fixed**. Height follows the form (T060) |
| e2e mobile-safari (F6) | A tap on a desktop-width menu trigger (touch laptop, iPad landscape) fired enter → open, then click → close | Defect (correctness) | **Fixed**: hover-open for `pointerType: mouse` only; a click on a hover-opened menu keeps it open, a second click closes. Regression test added |
| e2e mobile-safari (F7) | WebKit does not focus a clicked button, so dialogs could not return focus | Defect (WCAG 2.4.3) | **Fixed**: `Dialog returnFocusRef`; ChatFab passes its button; `openVideo(event.currentTarget)` for video CTAs |
| WDG (F8) | Social links' `aria-label` replaced NavLink's "(opens in a new tab)" hint | Defect (invisible) | **Fixed**: sr-only label text instead |
| WDG (F9) | Video dialog's offline fallback unreachable (cross-origin iframes never fire `error`) | Defect (spec edge case) | **Fixed**: `navigator.onLine` checked on open |
| WDG | Mobile group toggles lacked `aria-controls` | Defect (invisible) | **Fixed** |
| Detector (F12) | Recreation notice straggler at 375 | Our own addition (not reference) → taste | **Fixed**: `text-pretty` |
| Detector | 12/14/30 px literal sizes off the DESIGN.md ramp | Justified | One-off measured values (footer legal row, chat glyph), cited in code |
| Detector | Body text 10 px from the viewport edge | Justified | Route scaffold (temporary) and the reference's own 10 px mobile gutter |
| Detector | Skip link "layout shift" on focus | False positive | It becomes `position: fixed` when focused; nothing moves |
| WDG | Footer links/social icons have no hover state | Fidelity conflict (recorded Phase 1) | Kept: `states.json` records no change (FR-025) |
| WDG | `<nav className="contents">` in the header | Justified | Landmark semantics kept in current engines; role queries pass in Chrome and WebKit |
| WDG | No `theme-color` meta / tap-highlight colour | Justified | Reference HTML not archived; browser defaults kept rather than inventing chrome colour |
| Visual (F10) | Desktop nav labels ≈8 px wider; items drift up to 12 px right | Accepted deviation | Figtree vs Gilroy (FR-044) |
| Critique (F11) | Mobile nav does not close on an outside tap | **Open (unverified)** | Reference behaviour not captured; check on a real device in T075 |
| Critique (F13) | Mobile Resources / Why Trackier card radius not measured | **Open (unobservable)** | Keeps the desktop 22 px until captured |
| e2e | Hover colour and Tab-to-skip-link tests failed on mobile-safari | Test scope | Scoped to devices that support them (no hover on touch; Safari Tab skips links by default) |

**Impeccable critique** (degraded single-context run, recorded in the snapshot): **26/32 (Good)**, design specificity: authored for this product. 0 P0, 1 P1 (fixed), 7 P2 (fixed), 5 P3 (3 fixed, 1 accepted, 2 open).

**Checks after fixes**: ESLint clean; 77 unit; Playwright chromium + mobile-safari 59 passed, 65 skipped (scaffold pages, platform-scoped); `assets:check` OK; `impeccable detect` source scan: advisories only (justified above).

### Gate G2 result

**PASS: no open Defects.** Two open items (F11, F13) are unobservable in the captures and carried to T075.

| Shell sign-off | Reviewer | Date |
|---|---|---|
| Header, menus, mobile nav, footer, chat/video dialogs | _developer to sign_ | |

### design-gate-review (after `/speckit-implement`, Phase 2)

| # | Check | Tool | Result |
|---|---|---|---|
| 1 | Anti-pattern scan | `impeccable detect --json src` (engine 4.13.16), after fixes | 8 advisories, 0 warnings: all literal sizes measured on the reference (footer legal row 12/14 px, FAQ mobile question 19 px, pricing card body 24 px, testimonial 12/14 px, chat glyph 30 px), each cited in its component → **justified** |
| 2 | Interface guidelines | `web-design-guidelines` on `layout/`, `navigation/`, `ChatFab`, `Dialog`, `VideoDialog` | 4 defects fixed, rest justified or fidelity conflicts (T033 table) |
| 3 | Audit / critique | `/impeccable audit` procedure (inline) + `/impeccable critique` (T033) | Audit **17/20 (Good)**; critique 26/32 |
| 4 | React quality | vercel-react-best-practices, vercel-composition-patterns on changed components | No defects (state reset during render, stable context, refs read only in handlers, hoisted static data, explicit variants) |
| 5 | Visual fidelity | `npm run visual:shell`, state captures vs `reference/states/`; pages are still scaffolds (US1+ build them) | Shell exact at 4 widths (T033). Page comparisons start at T045 |

**Audit scores (shell + shared components)**: Accessibility 3 (WCAG AA met except the recorded reference-colour conflicts) · Performance 3 (see follow-up) · Theming 3 (tokens throughout; one-off measured values cited) · Responsive 4 (exact at 4 widths, no overflow at 320/1920, touch tap fixed) · Anti-patterns 4.

| Source | Finding | Classification | Action |
|---|---|---|---|
| Audit (a11y) | White social glyphs on the lilac `rgb(198,193,210)` square ≈1.8:1 (WCAG 1.4.11 asks 3:1 for non-text) | **Fidelity conflict** | Kept: exact reference colours (shell.json `footer.social`); each link has an accessible name. Developer may override |
| Audit (perf) | Main bundle 153.8 KB gz (Phase 1: 102 KB): ≈26 KB gz is inline menu-icon SVG (70 KB raw) on the critical path though only needed when a menu opens | Out of scope (measured in T078) | **Follow-up T077**: lazy-load the mega/dropdown/mobile panels, preloaded on trigger hover/focus |
| Audit (a11y) | Testimonial dots are 12 px buttons (WCAG 2.5.8 needs a 24 px target or spacing) | Out of scope until used | **Follow-up T041**: keep the 12 px visual dot inside a ≥24 px hit area |

### Gate result (Phase 2)

**PASS: no open Defects.** Re-run after fixes: lint clean, 77 unit, 59 e2e/visual passed (chromium + mobile-safari), detector advisories only.

### Follow-ups (carried)

- **T033**: developer signs the shell row above.
- **T035**: preview deploy (`npx vercel`) needs the developer's go-ahead.
- **T041**: dot hit areas ≥24 px; vertical testimonial card styling against the reference.
- **T075**: F11 (mobile nav outside-tap close) and F13 (mobile dropdown card radius) on a real device / fresh capture.
- **T077**: lazy menu panels (bundle follow-up above).
- **US pages**: non-Home pages must use the `data-section` ids in `reference/section-map.json`; `tests/visual/visual.spec.js` enforces order and ±5% heights as soon as a page renders sections.

---

## Final audit: six built pages (2026-12-20)

Scope: Home, Performance, Affiliate Platform, Pricing, About, Request Demo (Affiliate Tracking is still a scaffold). Method: `npm run visual` (4 widths), side-by-side review of the worst regions, fixes, re-run; then functional, accessibility, performance and anti-pattern checks. design-gate-review (after_implement) run as part of this audit.

### Visual comparison (sections within ±5% of the reference)

| Page | 1440 | 1280 | 768 | 375 |
|---|---|---|---|---|
| Home | 8/8 | 8/8 | 7/8 (hero −5.5%) | 8/8 |
| Performance | 8/8 | 7/8 | 6/8 | 5/8 |
| Affiliate Platform | 4/4 | 3/4 | 3/4 (hero −16%) | 2/4 |
| Pricing | 5/5 | 5/5 | 5/5 | 5/5 |
| About | 8/8 | 8/8 | 7/8 (culture −13.7%) | 8/8 |
| Request Demo | 3/3 | 3/3 | 0/3 | 1/3 |
| **Total** | | | | **127/144** (≈95 before the audit) |

Header/footer: 16/16 regions exact (notice excluded). No console errors and no horizontal overflow at 320/1920 on any route.

### Biggest differences found and fixed

| Area | Difference | Fix |
|---|---|---|
| Performance (bundle) | Main JS chunk 345 KB gzip: ~90 small logos/badges inlined as base64 | `build.assetsInlineLimit: 0` → 193 KB |
| Performance (bundle) | ~22 KB gzip of menu-icon SVG on the critical path | Menu panels + `navigationMenus.js` in a lazy `MenuPanel` chunk, preloaded on idle; ArrowDown focus waits for it → main chunk 169 KB |
| About @768 | Timeline stacked with big year blocks; reference zigzags from 768 | Row layout from 768 (year block 150px), icons from 1025 |
| About @768 | Leader cards side-by-side; reference stacks copy over portrait | Row layout only from 1025 |
| About @768 | Culture carousel 1-up; reference 2-up | `perView md:2` |
| About (all) | Innovation copy small; sections short | 24/36 copy; spacing from measured deltas |
| Pricing @768 | Hero card stacked; reference keeps illustration + form two-up | `md:grid-cols-2` |
| Pricing ≤1024 | Feature cards desktop-style; reference compact + centred at tablet | iconBox tablet variant |
| Pricing ≤1024 | "Still Comparing?" art shown; reference centres copy without art | Art from 1025 only |
| Request Demo @768 | Full-width stacked columns; reference keeps each column at half width (Elementor) | `md:[&>*]:w-1/2` |
| Request Demo @320 | 5px overflow: dial-code select inherited `w-full` (258px) | Own width class; grid children `min-w-0` |
| Anti-patterns | "→" text glyphs as button icons (craft floor ban) | Reference's own arrow SVGs (AwardCtaBand, MCP pill) |
| Accessibility | Audience-band inline link distinguished by colour only (axe link-in-text-block) | Underlined (colour was not reference-measured) |
| Theming | `#4b496b` literal in base.css | Token `--color-about-leader` (same measured value) |
| React | Quote step-2 schema rebuilt every render | Hoisted |

### Checks

| Check | Result |
|---|---|
| e2e (chromium + mobile-safari) | **93 passed**, 21 skipped (Chrome-only checks); new: `home.spec`, `links.spec`, `a11y.spec` |
| axe (6 routes × 375/1440) | 0 serious/critical; `color-contrast` excluded = the recorded reference-colour conflicts |
| Link contract (7 routes) | No `#`/`javascript:` hrefs; internal links only to in-scope routes; trackier.com same tab; `_blank` has `noopener` |
| Unit | 88 passed |
| Production build | OK; main 169 KB gzip, pages 3–16 KB, MenuPanel 25 KB |
| `impeccable detect` | 0 warnings; 52 advisories = measured one-off font sizes (justified, documented in components) |
| web-design-guidelines (forms, new sections) | Labels, autocomplete, inline errors + focused summary, "Please wait…", explicit image sizes, decorative images hidden: pass |

### Remaining (recorded, not fixed)

| Item | Reason |
|---|---|
| Testimonial cards taller at ≤768 (Performance, Request Demo) | Reference mobile capture shows no photo/stars (lazy images not rendered in its full-page capture); the recreation shows the real content |
| Affiliate Platform @768 hero −16%, @375 intro −7%, FAQ −10% | Spacing, next pass |
| Performance @768/375 features, integrations, CTA | Spacing, next pass |
| Request Demo @768 hero +8.7%, logos −9% | Spacing, next pass |
| **Affiliate Tracking page is a placeholder scaffold** | Linked from the Platform menu; needs T046/T051/T052 |
| Firefox/webkit/mobile-chrome matrix, real devices, Lighthouse | Not run in this audit |
| Developer sign-off rows (shell + per page) | Pending |

### Addendum: Affiliate Tracking Software built (2026-12-20)

| Check | Result |
|---|---|
| Sections ±5% | 1440 6/6 · 1280 4/6 · 768 3/6 · 375 3/6; no console errors; no overflow at 320/1920 |
| By-eye 1440 | Hero, intro, 5 overlapping feature rows, partner intro + blue panel with the reference wordmark watermark, customers band (6 logos), CTA, FAQ: match |
| Assets | `partners-watermark.svg` (slide background, Group-1000003168-1.svg) added with provenance |
| Fixed while building | H1 line-height bug on Affiliate Tracking **and Affiliate Platform** (`leading-[…]` meant for mobile overrode the 62px desktop size; now 62/68.2 as measured) — AP hero @768 −16% → −8.6% |
| Tabs | Performance's stacked tab list now declares `aria-orientation="vertical"` and moves with Up/Down (was Left/Right) |
| axe | 7 routes × 2 widths clean. `link-in-text-block` on brand-pink inline links is the recorded contrast conflict (design-research §6): allowed only for `.text-inline-link`; hover/focus underline added as the decided mitigation |
| e2e | 116 passed (chromium + mobile-safari) incl. new `product-pages.spec`; one axe test timed out under load and passed 3/3 on rerun |
| Deviation | T051 SlideShow → static `PartnerSlide`: the reference widget has a single slide |

**design-gate-review (after_implement), Affiliate Tracking**: detector 0 warnings (13 measured-size advisories, justified); web-design-guidelines on the 3 new files: pass; axe clean; React review: no inline components, explicit variants (`surface`, `orientation`, row `align`), hoisted data. **Gate PASS: no open Defects.**

### Addendum: tablet and mobile gaps closed (2026-12-20)

**Result: 167/168 sections within ±5% at 375/768/1280/1440** (was 143/168), no console errors, no overflow, header/footer 16/16 exact, all desktop sections unchanged. The visual regression spec (`tests/visual/visual.spec.js`) is green.

| Page / width | Difference found (side-by-side with the reference) | Fix (breakpoint-scoped) |
|---|---|---|
| Affiliate Platform @375 | Bullets 15px with 23px gaps (ref 18/27, 10px); art-first panels stacked copy-first; icon rows inline (ref stacked icon over centred text) | Bullet size/spacing; `imageStart` art first at all widths; stacked icon rows below 768; 10px panel padding |
| Request Demo @768/@375 | Form single-column (`sm:` breakpoint doesn't exist here — Tailwind defaults removed); G2 logo + badges wrapped; ref shows one wide testimonial card at 768 | 2-column form at all widths; one-row G2 strip (45/70/110px); `TestimonialCarousel perView` override (1 card at 768); padding matched to the reference card (which also holds the omitted reCAPTCHA) |
| Affiliate Tracking @375/@768/@1280 | Headings/lead too large below 1025 (ref 20–22px / 15–17px); mobile rows overlap (ref separate, left-aligned copy); tablet tiles too big; 1280 rows and customers band spacing | Type steps per breakpoint; mobile rows separated, left-aligned; compact tablet tiles; `lg:max-[1439px]` spacing for the 1280 band |
| Performance @768/@375/@1280 | Image-box icons 63–79px (ref ~40 at tablet); 1280 integrations diagram larger than the ref | `md:size-10`; diagram capped at 1134px between 1025–1439 only |
| About @768 | Culture slides without the reference's 50px gutter | `md:pr-[50px]` per slide |
| Heroes @768 (Home, Affiliate Platform, Affiliate Tracking) | 58–93px short | Tablet-only padding |
| Testimonials (shared) | 25px offset above the name below desktop | Offset only from 1025 |

**Justified (recorded, allowed in `visual.spec.js`)**: Request Demo testimonials @375 +6% — the reference capture never rendered the lazy photos and stars (empty photo slot); the recreation shows the real card content.

**design-gate-review**: detector 0 warnings (68 measured-size advisories; 1 colour advisory is the hex quoted in a CSS comment beside its token); axe clean on all routes; e2e chromium + mobile-safari green (two load-timeouts passed 12/12 on repeat); React review: no new components, explicit `perView` prop. **Gate PASS.**

---

## T078: Lighthouse (2026-12-20)

Lighthouse 12, run against production (https://trackier-site-recreation.netlify.app, the deploy from commit a5a7411), installed Google Chrome, headless. **Desktop** = `--preset=desktop`; **Mobile** = Lighthouse's default (Moto G Power, simulated slow 4G, 4× CPU), as defined in SC-007.

| Route | Profile | Perf | A11y | BP | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|
| `/` | desktop | 97 | 97 | 100 | 58 | 0.71 | 0.093 | 0 |
| `/` | mobile | 98 | 96 | 100 | 58 | 1.97 | 0.001 | 71 |
| `/performance-marketing-software/` | desktop | 100 | 100 | 100 | 58 | 0.41 | 0.000 | 0 |
| `/performance-marketing-software/` | mobile | 99 | 100 | 100 | 58 | 1.81 | 0.000 | 14 |
| `/affiliate-marketing-platform/` | desktop | 100 | 96 | 100 | 58 | 0.41 | 0.001 | 0 |
| `/affiliate-marketing-platform/` | mobile | 97 | 96 | 100 | 58 | 2.18 | 0.003 | 0 |
| `/affiliate-tracking-software/` | desktop | 100 | 93 | 100 | 58 | 0.45 | 0.001 | 0 |
| `/affiliate-tracking-software/` | mobile | 97 | 93 | 100 | 58 | 2.17 | 0.000 | 0 |
| `/pricing/` | desktop | 100 | 97 | 100 | 58 | 0.45 | 0.001 | 0 |
| `/pricing/` | mobile | 98 | 97 | 100 | 58 | 1.95 | 0.003 | 0 |
| `/about-us/` | desktop | 99 | 93 | 100 | 58 | 0.77 | 0.001 | 0 |
| `/about-us/` | mobile | 98 | 93 | 100 | 58 | 1.98 | 0.000 | 13 |
| `/request-demo/` | desktop | 99 | 100 | 100 | 58 | 0.63 | 0.001 | 0 |
| `/request-demo/` | mobile | 99 | 100 | 100 | 58 | 1.80 | 0.000 | 11 |

**Gate G8 (SC-007): PASS.** On every route and both profiles, LCP ≤ 2.18 s (target 2.5), CLS ≤ 0.093 (target 0.1) and TBT ≤ 71 ms (target 200). Desktop Performance, Accessibility and Best Practices are all ≥ 93 (target 90).

**Explained shortfalls (not defects):**

| Item | Reason |
|---|---|
| SEO 58 on every route | `is-crawlable` fails because of the deliberate `noindex` (FR-043), and `meta-description` is missing on purpose (the recreation is not meant to be indexed) |
| A11y 93–97 | `color-contrast` is the recorded set of reference colour conflicts (design-research §6). `link-in-text-block` on Affiliate Tracking is the recorded pink inline link (mitigated with a hover/focus underline). `target-size` on About is the culture carousel's dots: the reference's 10 px dots inside a 24 px-tall hit area. Each one keeps the source's look, per the CLAUDE.md fidelity rule |
| Performance's 6 feature icons (≈600 KB; Lighthouse "properly size images") | Five are **animated AVIF sequences** and one is an animated GIF (400 px, shown at 63–79 px). Sharp/libheif cannot decode AVIF sequences, and re-encoding the GIF made it larger (resized GIF 374 KB; animated WebP 604 KB). Resizing would drop the animation the source has, so they are kept as they are (fidelity rule) |
| Unused JS ≈ 56–63 KB | React Router and the shared shell. Routes are already split and the menu panels load lazily. No clear win left |

**Clear wins fixed (in the source; they reach production with the next deploy):**

| Fix | Effect (local `vite preview` Lighthouse, same profiles) |
|---|---|
| Home hero decoration: `width`/`height` 1277×149 → 496×182, the SVG's intrinsic size. The reserved box had the wrong aspect ratio, so the hero grew when the SVG loaded. It still renders at 1282×470 @1440, as before | Home desktop CLS 0.093 → **0.000** |
| About leader photos (3 PNGs, 68–87 KB) → AVIF via imagetools `?format=avif` | About page weight 480 → **271 KB**; "modern image formats" 201 KB → 0 |
| Performance dashboards 07 and 10 (PNG 67/100 KB) → AVIF (9.5/16 KB) | Performance mobile weight 923 → **787 KB**; "modern image formats" 117 KB → 0 |
| Performance integrations diagram (2560 px AVIF shown at 355–1300 px) → `<picture>` AVIF + WebP at 720/1080/1440/2560 with the existing `sizes` | Mobile loads the 1440 w AVIF (20 KB) instead of 2560 w (34 KB) |
| Home accolade badges (359–380 px, shown at 60–109 px) → 240 w (140 w for the round badge) | Home desktop "properly size images" ≈ 92 KB → small |
| Pricing hero art was `loading="lazy"` although it is the LCP element (load delay 60% of LCP) → `priority: 'high'` (eager, `fetchpriority="high"`), like the other heroes | Removes the lazy-load delay on the Pricing LCP |

Checked by eye at 2×/3× DPR (leader photo, dashboard 10, integrations diagram): no visible compression artefacts. The other hero images already had `fetchpriority="high"` and eager loading; the Figtree font is preloaded in `index.html`; images below the fold are lazy. The hero images are not `<link rel=preload>`ed: this is a client-rendered SPA and the hashed URL is only known to the route chunk. With LCP ≤ 2.2 s on mobile, a build-time preload plugin is not a clear win.

Local Lighthouse mobile LCP reads 2.6 s because `vite preview` serves uncompressed JS. Netlify serves it compressed, so production is the figure of record.

### Re-run on production after the redeploy (2026-12-20, commit b0a24b8)

Redeployed at the developer's request (`netlify deploy --prod`). Production checks V2/V3/V16: 24/24 pass. Same Lighthouse settings as above.

| Route | Profile | Perf | A11y | BP | LCP (s) | CLS | TBT (ms) | Page weight KB (before → after) |
|---|---|---|---|---|---|---|---|---|
| `/` | desktop | 99 | 97 | 100 | 0.78 | 0.000 | 0 | 430 → 390 |
| `/` | mobile | 97 | 96 | 100 | 2.23 | 0.000 | 64 | 300 → 300 |
| `/performance-marketing-software/` | desktop | 98 | 100 | 100 | 0.64 | 0.000 | 0 | 944 → 948 |
| `/performance-marketing-software/` | mobile | 99 | 100 | 100 | 1.82 | 0.000 | 27 | 923 → 782 |
| `/affiliate-marketing-platform/` | desktop | 99 | 96 | 100 | 0.62 | 0.000 | 0 | 301 → 301 |
| `/affiliate-marketing-platform/` | mobile | 97 | 96 | 100 | 2.18 | 0.000 | 0 | 254 → 254 |
| `/affiliate-tracking-software/` | desktop | 99 | 93 | 100 | 0.66 | 0.000 | 0 | 367 → 367 |
| `/affiliate-tracking-software/` | mobile | 97 | 93 | 100 | 2.17 | 0.000 | 0 | 279 → 279 |
| `/pricing/` | desktop | 100 | 97 | 100 | 0.46 | 0.000 | 0 | 263 → 263 |
| `/pricing/` | mobile | 98 | 97 | 100 | 1.95 | 0.000 | 0 | 263 → 263 |
| `/about-us/` | desktop | 98 | 93 | 100 | 0.69 | 0.000 | 0 | 480 → 270 |
| `/about-us/` | mobile | 99 | 93 | 100 | 1.89 | 0.000 | 17 | 476 → 266 |
| `/request-demo/` | desktop | 99 | 100 | 100 | 0.70 | 0.000 | 0 | 326 → 326 |
| `/request-demo/` | mobile | 97 | 100 | 100 | 2.07 | 0.000 | 10 | 300 → 300 |

**Gate G8: PASS** on the deployed fixes. **CLS is 0.000 on every route and profile** (home desktop was 0.093); LCP ≤ 2.23 s; TBT ≤ 64 ms; desktop Performance/A11y/BP ≥ 93. About is 44% lighter and Performance mobile 15% lighter. Home's mobile LCP moved from 1.97 to 2.23 s, within normal run-to-run network variation (the same build, no change on the mobile hero path). Pricing's LCP is unchanged (1.95 s): the eager hero removes the lazy-load step, but on this SPA, LCP is bounded by the JS route chunk.

---

## T075: browser matrix (2026-12-20)

`npm run test:e2e:matrix` on the local production build (`vite build` + `vite preview`), with the T078 image changes included. Playwright 1.66.1: **chromium** = installed Google Chrome; **firefox** = Firefox 162.0.1; **webkit** = WebKit (Desktop Safari); **mobile-safari** = iPhone 15 (WebKit); **mobile-chrome** = Pixel 7 (Chromium). 112 tests per project.

| Run | Result |
|---|---|
| First run | 349 passed, **1 failed**, 210 skipped: `visual.spec` about-us@768 on **mobile-chrome**, culture −7.1% (1104 vs 1189 px) |
| Diagnosis | Not engine-specific: the same test passes 3/3 on both mobile-chrome and chromium when repeated alone. It was a load-time measurement flake. It ran on mobile-chrome only because its skip checked `browserName === 'chromium'`, which Pixel 7 also matches |
| Fix | The visual geometry and overflow checks now skip by **project name** (`chromium` only), as their comment intended: the reference geometry was measured in desktop Chrome |
| Final run | **318 passed, 0 failed**, 242 skipped. Every project is green |

Skips are by design: visual geometry, overflow and axe run once in Chrome; hover checks need a pointer device; Tab-to-link is a Safari user setting; production checks need `BASE_URL`. **No engine-specific failures** in Firefox, WebKit, mobile Safari or mobile Chrome.

Real devices: see the checklist below (D1–D14). **T075 stays open until the developer fills it in.**

**design-gate-review (after_implement, T075/T078 pass)**. Scope: data-only image changes (5 data modules) and `tests/visual/visual.spec.js`. No component or style changes.

| Check | Result |
|---|---|
| `impeccable detect` | 0 warnings; 69 advisories, the same set as before (measured one-off sizes plus the hex quoted in a CSS comment); none in the changed files |
| web-design-guidelines (changed image entries) | Explicit `width`/`height` kept on every image (the home decor now has its true aspect ratio); the LCP image is eager with `fetchpriority="high"`; decorative images keep `alt=""` and `aria-hidden`; the `<picture>` has AVIF, then WebP, then `<img>` fallback with `sizes` |
| React review | No component changes; image transforms happen at build time (imagetools), so there is no runtime cost |
| Visual fidelity | `visual.spec` in chromium on this build: all 7 pages × 375/768/1280/1440 within ±5% (the 1 recorded justification); by-eye 2×/3× checks of the re-encoded images; home banner still renders at 1282×470 @1440 |
| Matrix | 5 projects green (318 passed) |

**Gate PASS: no open Defects.**

---

## T075: real-device checklist (for the developer, by hand)

Devices: **iPhone with Safari** (iOS 17 or later) and **an Android phone with Chrome**. Use the production URL. Allow about 20 minutes per device. Mark each cell ✓, or ✗ with a short note. Portrait unless stated.

| # | Check | Routes | iPhone Safari | Android Chrome |
|---|---|---|---|---|
| D1 | Open every route from the menu, then pull-to-refresh on each: the page reloads (no 404) and nothing scrolls sideways | all 7 | | |
| D2 | Menu: ☰ opens and ✕ closes it; Platform / Resources / Why Trackier expand and collapse; a link navigates and closes the menu | `/` and one inner page | | |
| D3 | **F11**: with the menu open, tap outside it (the page area below). Note whether it closes. Compare with trackier.com on the same phone and write down what the real site does | `/` | | |
| D4 | **F13**: the corner radius of the expanded Resources / Why Trackier cards looks like trackier.com's (screenshot both if unsure) | `/` | | |
| D5 | Carousels swipe left/right with a finger and snap to a card; the dots/arrows work; autoplay resumes after a swipe | `/` (testimonials, logos), `/about-us/` (culture) | | |
| D6 | Performance tabs/accordion: each item opens its dashboard image and nothing jumps | `/performance-marketing-software/` | | |
| D7 | FAQ accordions open and close; the page doesn't jump | `/pricing/`, `/affiliate-tracking-software/` | | |
| D8 | Request Demo form: the keyboard type matches each field (email → @ keyboard, phone → number pad); the country-code picker opens the native picker; submitting it empty shows inline errors and focuses the first one; a valid submit shows the success state; iOS does **not** zoom in when a field is focused | `/request-demo/` | | |
| D9 | Pricing quote form: steps 1 → 2 work; errors and success as in D8 | `/pricing/` | | |
| D10 | Chat button (💬): opens the chat dialog; the form fits on screen with the keyboard open; ✕ closes it and the button gets focus back | `/` | | |
| D11 | Video CTA: opens the dialog and plays inline; closing it stops the sound | `/` hero, `/request-demo/` | | |
| D12 | Rotate to landscape on `/` and `/pricing/`: the layout reflows and nothing is cut off or overflows | 2 routes | | |
| D13 | Text size: set the phone's text size one or two steps larger and reload `/`. Nothing overlaps or is cut off (headings may wrap) | `/` | | |
| D14 | Footer: links open (trackier.com in the same tab; socials in a new tab); the recreation notice is visible at the bottom | `/` | | |

Tested on (model / OS version / browser version): iPhone ____________ · Android ____________ · Date ________

Anything ✗ goes into the Findings table above as a Defect (correctness) or a fidelity item.

---

## Sign-off (for the developer to approve)

Evidence as of 2026-12-20: build at the commit that adds this section. **Sections** = sections within ±5% of the reference height across 375/768/1280/1440 (`tests/visual/visual.spec.js`, last full comparison in the spacing addendum). **Matrix** = T075 above. **Lighthouse** = T078 re-run on production after the redeploy (b0a24b8).

To approve a row, put your name and the date in it and set Decision to **Approved**. Otherwise set it to **Changes** and list them in Notes.

| Scope | Sections ±5% | Gate reviews | Matrix (5 projects) | Lighthouse desktop Perf / A11y / BP · mobile LCP | Open items | Decision | Reviewer | Date |
|---|---|---|---|---|---|---|---|---|
| Shell (header, footer, menus, chat, video dialog) | 16/16 header and footer regions exact | G2 PASS (Phase 2) | Green | n/a (part of every route) | F11, F13: device checks D3/D4 | | | |
| `/` Home | 32/32 | Final audit: PASS | Green | 99 / 97 / 100 · 2.23 s | none (CLS 0.093 → 0 deployed) | | | |
| `/performance-marketing-software/` | 32/32 | Final audit: PASS | Green | 98 / 100 / 100 · 1.82 s | Animated feature icons kept at 400 px (fidelity) | | | |
| `/affiliate-marketing-platform/` | 16/16 | Final audit: PASS | Green | 99 / 96 / 100 · 2.18 s | none | | | |
| `/affiliate-tracking-software/` | 24/24 | Addendum gate: PASS | Green | 99 / 93 / 100 · 2.17 s | Pink inline-link contrast (recorded conflict) | | | |
| `/pricing/` | 20/20 | Final audit: PASS | Green | 100 / 97 / 100 · 1.95 s | none | | | |
| `/about-us/` | 32/32 | Final audit: PASS | Green | 98 / 93 / 100 · 1.89 s | Carousel dot target size (reference look, recorded) | | | |
| `/request-demo/` | 11/12 | Final audit: PASS | Green | 99 / 100 / 100 · 2.07 s | Testimonials @375 +6% (justified: reference capture artefact) | | | |

Decisions only you can make before signing: (1) keep the reference's low-contrast colours (design-research §6), or change them for WCAG AA; (2) the real-device results (D1–D14).
