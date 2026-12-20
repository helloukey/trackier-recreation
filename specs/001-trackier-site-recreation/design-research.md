# Design Research: Trackier Website Recreation

**Gate**: `design-gate-plan` (before `/speckit-plan`), 2026-12-19
**Inputs**:
- the spec;
- the [page inventory](research/page-inventory.md);
- live captures of the 7 reference pages at 375, 768, 1280 and 1440 px, made with headless Chrome over the DevTools Protocol. The Claude in Chrome extension was not connected, so this replaced it.

## 1. Source measurements

- **Design system**: [`/DESIGN.md`](../../DESIGN.md), with its frontmatter tokens and the motion and breakpoint sidecar in [`/.impeccable/design.json`](../../.impeccable/design.json).
- **Product truth**: [`/PRODUCT.md`](../../PRODUCT.md).
- **Raw computed styles**: [`reference/measurements/computed.json`](reference/measurements/computed.json). For every page at 375 and 1440 px (and the homepage at all four widths) it holds:
  - Elementor global variables and breakpoints;
  - header position;
  - typography of every heading and paragraph;
  - buttons, inputs, and each section's background, padding and inner width;
  - animation and carousel settings;
  - broken images (none found).
- **Reference screenshots**: [`reference/screenshots/`](reference/screenshots/), 28 full-page PNGs, one per page per width (`<page>@<width>.png`). These are the frozen visual baseline for SC-002.
- **Capture method** (reproducible): the WP Rocket site defers JavaScript until real input. The capture therefore:
  1. sends real mouse and wheel input events, then scrolls the whole page;
  2. sets `content-visibility:auto` sections to `visible` before the full-page screenshot;
  3. counts how many elements are still hidden by entrance animations. That count was 0 on every page.

  The tool lives in the scratchpad and is re-created as `tools/capture-reference.mjs` in Phase 1 (see plan).

### Findings that close inventory items marked [BROWSER]

| Item | Finding |
|---|---|
| Fonts | Gilroy at 400, 500, 600 and 700, self-hosted as TTF files (commercial). It is replaced by **Figtree**, the closest of 9 free candidates measured: text widths on average within 0.8% of Gilroy's, and x-height and cap height at 1.000 and 1.001 of Gilroy's. Next best were Outfit (1.3%) and Red Hat Display (1.4%). |
| Breakpoints | Mobile at 767 px and below; tablet at 1024 px and below. The menu switches to the mobile toggle at 1024 px. |
| Header | Static, not sticky. 83 px tall on desktop, 64 px on mobile. Two themes: light text over a navy hero, and dark text over a light hero. |
| Menus | Desktop menus open **on hover** with a fade-in. **Platform** is a white, rounded, 1320 px three-column mega-panel: icon tiles; Best in Class on a pale-grey column with the bear mascot and arrow links. **Resources** and **Why Trackier** are about 365 px dropdowns with icons. An open trigger turns pink with its caret flipped. Captures: `reference/states/menu-*@1440.png`; structure (links, icons) in `measurements/states.json`. |
| Hero word | Rotates between Brands (#FF507E), Ad Networks (#356AFF) and Ad Agencies (#27DB94) every 3000 ms, with a 500 ms ease-in-out fade-and-slide of ±20 px. |
| Entrance motion | `fadeInUp`, staggered at 0, 150, 300 and 450 ms; `zoomIn` on single hero elements. |
| Carousels | Logo strip: auto-advances every 3000 ms, 500 ms transition, 5 logos per view (2 on mobile). Homepage testimonials: **vertical**, 3 visible, every 5000 ms with a 300 ms transition, dot navigation. Other testimonial and image carousels: every 3000 ms with a 500 ms transition. Affiliate Tracking slides: every 5000 ms with a 500 ms transition. |
| Homepage feature tabs | 5 tabs on desktop; on mobile they become an accordion (the second copy of the markup). |
| About timeline | A **static vertical zigzag timeline**, not a carousel. The carousel on About is "Growing Better Together" (3 slides, dot navigation). Update inventory §3.5 and FR-023 to match. |
| Chat popup | Captured by clicking on 2026-12-20. A centred white modal holds a HubSpot form (cross-origin iframe) with the intro line, Full Name\*, Email\*, Phone Number (default +91), "Type your Message" and a navy Submit button (contracts/forms.md Form C). |
| Mobile navigation | At 1024 px and below: the toggle becomes ✕, and a compact dark dropdown lists the 4 top-level items. Each group expands into the white card. **Header CTAs are hidden**, and there is **no scroll lock**. Captures: `reference/states/mobile-nav-*@375.png`. |
| Hover and focus states | `measurements/states.json` (computed before and after hover, plus the reference's own `:hover` and `:focus` CSS rules): header Request Demo goes from #232345 to signal green with navy text; Free Trial's outline text and border turn green; hero Book a Demo text turns green; industry cards' background turns white; Performance image boxes gain `0 0 23px 7px rgba(0,0,0,.1)`. Other buttons and links show **no visible hover change** (a generic `a:hover` rule is overridden). Focus-visible is a **2 px solid black outline, 2 px offset, with a 4 px white ring**, adopted as the recreation's focus style. |
| Request Demo extras | A G2 rating block ("4.7 out of 5", 5 stars, 4 G2 badges) sits under the intro; it was missing from the original inventory and has now been added. Google reCAPTCHA is in the form: **omitted** (spec FR-031). |
| Phone field | Uses a country-code picker (intl-tel-input style). It is reproduced as a native `<select>` of country codes paired with a tel input, so no third-party widget is needed. Confirm against the reference visually. |

## 2. Token mapping (DESIGN.md → code)

Tailwind v4 uses CSS-first `@theme` in `src/styles/tokens.css`, following ui-ux-pro-max (html-tailwind, "Semantic colors" and "Theme color variables": declare tokens in `@theme` rather than as arbitrary values). Every DESIGN.md token becomes one CSS custom property and a matching utility:

| DESIGN.md token | `@theme` variable | Utility example |
|---|---|---|
| colors.midnight-navy … colors.white (21 colours) | `--color-midnight-navy` … | `bg-midnight-navy`, `text-heading-ink` |
| typography.* (15 roles) | `--text-<role>`, `--text-<role>--line-height`, `--text-<role>--font-weight`, `--font-sans: "Figtree", system-ui, sans-serif` | `text-hero-display`, `font-sans` |
| Mobile type sizes (e.g. hero 38 px, section 30 px) | responsive variants in each component: `text-[length:var(--text-hero-display-sm)]`, or `max-md:text-*` | — |
| rounded.* | `--radius-hairline`, `--radius-button`, `--radius-pill`, `--radius-tag` | `rounded-button` |
| spacing.container / container-narrow | `--container-site: 1320px`, `--container-narrow: 1050px` | `max-w-site` |
| breakpoints | `--breakpoint-md: 768px`, `--breakpoint-lg: 1025px` (the reference switches at ≤767 and ≤1024) | `md:`, `lg:` |
| motion (sidecar) | `--ease-standard`, `--duration-button: 300ms`, `--duration-header-button: 400ms`, `--stagger: 150ms` | `duration-button` |

Rule: components never use raw hex or pixel values that duplicate a token (constitution Principle IV). Values used only once may be written as arbitrary values, with a comment citing `computed.json`.

## 3. Component inventory → planned React components

| Reference pattern (pages) | Planned component(s) | Variants (explicit, not boolean) |
|---|---|---|
| Header + mega-menu + dropdowns (all) | `layout/SiteHeader`, `navigation/MegaMenu` (compound: `MegaMenu.Root/Trigger/Panel/Group/Link`; 1320 px panel), `navigation/DropdownMenu` (about 365 px), `navigation/MobileNav` | `SiteHeader` theme: `onDark` or `onLight`, set per page in route config |
| Footer (all) | `layout/SiteFooter` | — |
| Chat button + popup (all) | `ui/ChatFab` + `ui/Dialog` + `forms/ContactPopupForm` | — |
| Video modal "Explore the Platform" (Home, Request Demo) | `ui/Dialog` + `sections/VideoModal` | — |
| Buttons and links | `ui/Button` (polymorphic `a`/`Link`/`button`) | `variant`: `dark`, `green`, `outlineLight`, `outlineDark`, `pink`, `blue`, `headerDemo`, `learnMore`, `pill`; `size`: `md`, `sm` |
| Eyebrow tag | `ui/Eyebrow` | `tone`: `onDark`, `onLight` |
| Hero (each page differs) | `sections/hero/HomeHero` (with `RotatingWord`), `sections/hero/ProductHero`, `sections/hero/CenteredHero` (created in Foundational, T030; shared by Pricing and About) | Different composition per page (spec: "do not force identical layouts") |
| Logo strip (Home, Performance, Affiliate, Request Demo) | `sections/LogoCarousel` | `perView` from config |
| Industry cards (Home) | `sections/IndustryGrid` + `ui/Card` | — |
| Feature tabs to accordion (Home) and nested tabs (Performance) | `ui/Tabs` (compound `Tabs.List/Tab/Panel`, roving focus), `ui/Accordion` (compound), `sections/FeatureTabs` switching layout at the breakpoint | `FeatureTabs` layout: `panel` (Home), `nested` (Performance) |
| Testimonials | `sections/TestimonialCarousel` | `orientation`: `vertical` (Home Accolades) or `horizontal` (Performance, Request Demo) |
| Ratings and award badges (Home) | `sections/Accolades` | — |
| FAQ (Home, Affiliates, Pricing) | `sections/FaqSection` on `ui/Accordion` | `defaultOpen` = first item |
| CTA bands and cards | `sections/CtaBand` | `tone`: `mint`, `yellow`, `pink`, `navy`, `ice` |
| Feature grid and image boxes | `sections/FeatureGrid` | `columns` 2/3, `item`: `iconBox` or `imageBox` |
| Solution rows (Performance) | `sections/MediaRow` | `align`: `start` or `end` |
| Use-case cards (Affiliate Marketing Platform) | `sections/UseCaseGrid` | — |
| Slides (Affiliate Tracking) | `sections/SlideShow` (shared carousel core) | — |
| Pricing quote wizard | `forms/QuoteWizard` (steps, state lifted into a provider) | step `1`, `2`, `success` |
| Request Demo form | `forms/DemoRequestForm` | — |
| Form primitives | `forms/Field`, `forms/TextInput`, `forms/Select`, `forms/PhoneInput`, `forms/RadioGroup`, `forms/CheckboxGroup`, `forms/Consent`, `forms/ErrorSummary` | — |
| Counters (About) | `sections/StatCounters` + `hooks/useCountUp` | — |
| Leadership cards (About) | `sections/LeaderList` | — |
| Timeline (About) | `sections/MilestoneTimeline` (static zigzag) | — |
| Culture carousel (About) | `sections/CultureCarousel` (shared carousel core) | — |
| Entrance animation | `ui/Reveal` (IntersectionObserver plus CSS keyframes; none under reduced motion) | `effect`: `fadeInUp` or `zoomIn`, with a delay |
| Recreation notice | Inside `SiteFooter` legal row | — |

There is one carousel engine (`ui/Carousel`, compound) behind the logo, testimonial, slides and culture carousels. That gives a single implementation of autoplay, pause on hover and focus, reduced-motion handling and keyboard support.

## 4. React architecture rules (named source)

| Rule | Source |
|---|---|
| Use compound components (shared context) for Tabs, Accordion, MegaMenu, Carousel and Dialog; no `tabs={[]}` prop arrays | vercel-composition-patterns `architecture-compound-components`; ui-ux-pro-max react "Compound components" |
| Use explicit variants (`variant="green"`) instead of boolean modes (`isGreen`, `outlined`) | vercel-composition-patterns `patterns-explicit-variants`, `architecture-avoid-boolean-props` |
| Prefer `children` over `renderX` props | vercel-composition-patterns `patterns-children-over-render-props` |
| Keep wizard state in a provider; steps consume it, and the "Back" step keeps its answers | vercel-composition-patterns `state-lift-state`, `state-decouple-implementation` |
| React 19: use `use(Context)` and a `ref` prop rather than `forwardRef` | vercel-composition-patterns `react19-no-forwardref` |
| Split code per route with `React.lazy`; keep the home route eager | vercel-react-best-practices `bundle-dynamic-imports`; ui-ux-pro-max react "Lazy load components" |
| Import directly, with no barrel `index.js` re-exports | vercel-react-best-practices `bundle-barrel-imports` |
| Load the Vimeo iframe only when the modal opens, and load the map only if one is ever needed | vercel-react-best-practices `bundle-conditional`, `bundle-defer-third-party` |
| Preload the hero image and the Figtree 700/500 files; preload a route chunk on link hover | vercel-react-best-practices `rendering-resource-hints`, `bundle-preload` |
| Use passive scroll listeners, prefer IntersectionObserver, and attach one shared listener | vercel-react-best-practices `client-passive-event-listeners`, `client-event-listeners` |
| Compute derived state during render, not in effects; put interaction logic in event handlers | vercel-react-best-practices `rerender-derived-state-no-effect`, `rerender-move-effect-to-event` |
| Never define components inside components; hoist static JSX and data | vercel-react-best-practices `rerender-no-inline-components`, `rendering-hoist-jsx` |
| Use the ternary operator, not `&&`, for conditional rendering | vercel-react-best-practices `rendering-conditional-render` |
| Animate a wrapper `div`, not the SVG itself; keep SVG precision low | vercel-react-best-practices `rendering-animate-svg-wrapper`, `rendering-svg-precision` |
| Wrap each route in an error boundary | ui-ux-pro-max react "Use error boundaries" |
| Use semantic elements (`button`, `nav`, `a`) and never a `div` with `onClick` | ui-ux-pro-max react "Use semantic HTML" (High) |
| Skip view transitions: the spec has no route or state transitions | vercel-react-view-transitions (not applicable) |

## 5. UX and accessibility rules

These come from ui-ux-pro-max `--domain ux`, applied within the fidelity rule.

- **Navigation**:
  - Keep back-button behaviour standard; React Router uses history push.
  - The header is not fixed, so no padding compensation is needed.
  - The hover-opening menus must also open on click, focus and Enter, and close on Escape or a click outside (spec FR-002).
- **Forms**:
  - Validate on blur and on submit.
  - After a failed submit, move focus to a focusable error summary at the top of the form that links to each invalid field. Keep the inline errors too.
  - Errors are linked to their fields with `aria-describedby` and `aria-invalid` (spec FR-032).
- **Focus**:
  - Every control has a visible focus indicator.
  - Focus stays inside open dialogs and is never hidden by the chat button.
- **Motion**:
  - Respect `prefers-reduced-motion`: no entrance animations, carousel autoplay, hero word rotation or counter animation (spec edge cases).
  - Keep only the reference's own animations.
  - Use shared motion tokens; never copy one duration to everything.
  - Easing: ease-out when things arrive, ease-in-out for the hero word (as in the reference).
- **Carousels**:
  - Autoplay pauses on hover, on focus within the carousel, and when it is out of view.
  - Controls are buttons with accessible names.
  - The current slide is announced politely.

## 6. Known conflicts (fidelity rule in CLAUDE.md: keep the look, fix what is invisible, record the rest)

| Conflict | Measured | Decision under the fidelity rule |
|---|---|---|
| Brand-pink inline links on white | 3.13:1 (AA needs 4.5:1) | **Decided 2026-12-20 (default): keep the reference look.** Add an underline on hover and focus (invisible at rest). The developer may override in `design-review.md`. |
| White text on signal-green "30 Days Free Trial" | 1.8:1 | **Decided 2026-12-20 (default): keep the reference look**, recorded. Navy text (as on the other green CTAs) remains available if the developer overrides. |
| White text on brand-pink "View Open Roles" | 3.13:1 | **Decided 2026-12-20 (default): keep the reference look**, recorded. |
| Electric-blue text on ice blue (FAQ question highlight) | 3.97:1 | Passes as large text (26 px bold), so no conflict at that size. Record any use at body size. |
| Hover-only menus | — | Add click, focus and keyboard opening. Hover behaviour looks the same. |
| Gilroy unavailable | — | Use the Figtree substitute (FR-044), recorded once. |
| Static header | — | Reproduced as-is (not sticky). This is not a conflict. |
| Link targets | — | Reference pages open in the **same tab**, as on the reference; third-party links follow the reference's `target` per link (spec FR-012). This is not a deviation. |
| reCAPTCHA (Request Demo) | — | **Omitted**: it is bot detection bound to Trackier's site key. A fake checkbox would be a placeholder interaction (constitution VI). Accepted deviation, recorded once. |
| Focus style | — | The reference's own focus-visible style (2 px black outline, 4 px white ring) is used everywhere. It is visible on both light and navy backgrounds. |

## 7. Spec and inventory corrections

These come from browser findings and do not change scope.

- Inventory §3.5: the About **"Our Journey" timeline is static**. The About carousel is "Growing Better Together". Spec FR-023 lists the "About timeline" among carousels; read it as the culture carousel. The timeline is a static list.
- Header CTAs: the "Free Trial" style differs by header theme. Both variants are captured.
