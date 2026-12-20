# Trackier Website Recreation (unofficial)

An **unofficial, non-commercial recreation** of seven public pages of [trackier.com](https://trackier.com/), built with AI-assisted development through [GitHub Spec Kit](https://github.com/github/spec-kit). **Not affiliated with Trackier.** Every page is `noindex`, and every form is a local demonstration: nothing is sent or stored.

**Live site:** https://trackier-site-recreation.netlify.app

| Page | Route |
|---|---|
| Home | `/` |
| Performance Marketing Software | `/performance-marketing-software/` |
| Affiliate Tracking Software | `/affiliate-tracking-software/` |
| Affiliate Marketing Platform | `/affiliate-marketing-platform/` |
| Pricing (personalised quote; the reference publishes no prices) | `/pricing/` |
| About Us | `/about-us/` |
| Request Demo | `/request-demo/` |

Paths without the trailing slash redirect to the canonical route. Links to trackier.com pages outside this scope open the real site in the same tab, as the reference does. Any other URL shows a styled 404 page.

## Prerequisites

- **Node ≥ 22.12** (see `engines` in `package.json`).
- **npm**: install with `npm ci`, which reproduces the committed lockfile.
  - To add or change dependencies, use npm ≥ 12 (`npx npm@latest install …`). npm 11.5's resolver crashes on vitest's optional peer set.
- **Google Chrome**, for the Playwright `chromium` project and the screenshot tooling, which drive the installed Chrome.
- **Optional:** the Playwright WebKit browser for the `mobile-safari` and `webkit` projects (`npx playwright install webkit`). Install all browsers for the full matrix with `npx playwright install`.

## Setup

```bash
git clone https://github.com/helloukey/trackier-recreation.git
cd trackier-recreation
npm ci
npm run dev        # http://localhost:5173
```

The reference images are committed under `src/assets/` with their sources recorded, so no download step is needed. `npm run assets:fetch` only re-downloads them from trackier.com, and skips files that already exist.

To check the production build locally:

```bash
npm run build      # → dist/
npm run preview    # http://localhost:4173
```

`predev` and `prebuild` copy the self-hosted Figtree font files into `public/fonts/`, so `index.html` can preload them.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Vite dev server on :5173. It also serves the development-only component kit at `/__kit/`, which is excluded from production builds |
| `npm run build` / `npm run preview` | Production build into `dist/` / serve it on :4173 |
| `npm run lint` | ESLint, with the jsx-a11y and react-hooks rules |
| `npm run test:unit` | Vitest: design-token parity with `DESIGN.md`, link rules, form validation, the quote-wizard reducer, the counters |
| `npm run test:e2e` | Playwright on the installed Chrome (builds and serves the app itself) |
| `npm run test:e2e:matrix` | Playwright across chromium, firefox, webkit, mobile-safari and mobile-chrome |
| `npm run test:a11y` | axe-core on every route at 375 and 1440 px |
| `npm run visual -- --page <id>` / `-- --all` | Screenshot comparison against the frozen reference (see below) |
| `npm run visual:shell` | Header and footer regions of `/` and `/pricing/` against the reference |
| `npm run visual:map` | Rebuild `reference/section-map.json` and check it against the reference measurements |
| `npm run visual:validate-reference` | Check the 28 reference screenshots for capture defects |
| `npm run assets:fetch` / `npm run assets:check` | Re-download reference images / check that every asset has provenance and nothing hotlinks trackier.com |

Page ids for `npm run visual`: `home`, `performance-marketing-software`, `affiliate-tracking-software`, `affiliate-marketing-platform`, `pricing`, `about-us`, `request-demo`. Add `--width 375|768|1280|1440` to compare a single width.

## Testing and visual verification

**Automated tests** (`tests/`):

| Suite | Covers |
|---|---|
| `unit/` (88 tests) | Tokens match `DESIGN.md`; link resolution; validators (work email, phone, website, consent); quote-wizard gating and Back; count-up behaviour |
| `e2e/navigation`, `routes`, `smoke` | Mega-menu (hover, click, keyboard, touch), mobile navigation, footer links, chat dialog, every route plus the 404 page, slash-less redirects, `noindex` |
| `e2e/home`, `product-pages`, `pricing`, `about`, `request-demo` | Each page's sections in reference order, tabs and accordions, FAQ, the video dialog, the quote wizard, counters, the culture carousel, and all form states. They also check that forms make no network requests and that no prices appear |
| `e2e/links` | The link contract on all seven routes, no browser console errors, and no horizontal overflow at 320 and 1920 px |
| `e2e/a11y` | axe-core with the WCAG 2.1 A/AA rules on all seven routes at 375 and 1440 px |
| `visual/visual.spec.js` | Section order and heights (within ±5%) against the reference for every page at four widths |

**Visual verification** follows [`specs/001-trackier-site-recreation/contracts/visual-verification.md`](specs/001-trackier-site-recreation/contracts/visual-verification.md):

1. `npm run visual` builds the app, serves it, and captures each page at 375, 768, 1280 and 1440 px with the same user agents and scroll procedure as the reference capture.
2. Output goes to `specs/001-trackier-site-recreation/visual-diff/<page>@<width>/`:
   - `recreation.png` (not committed);
   - `diff.png` (not committed);
   - `report.json`, which holds section heights against [`reference/section-map.json`](specs/001-trackier-site-recreation/reference/section-map.json), heading and type checks, hover states and overflow.
3. Pixel mismatch is reported for information only. Font substitution makes it noisy, so the pass/fail checks are section heights and computed styles.

**Current status** (sections within ±5% of the reference):

| Page | 1440 | 1280 | 768 | 375 |
|---|---|---|---|---|
| Home | 8/8 | 8/8 | 7/8 | 8/8 |
| Performance | 8/8 | 7/8 | 6/8 | 5/8 |
| Affiliate Tracking | 6/6 | 4/6 | 3/6 | 3/6 |
| Affiliate Platform | 4/4 | 3/4 | 3/4 | 2/4 |
| Pricing | 5/5 | 5/5 | 5/5 | 5/5 |
| About | 8/8 | 8/8 | 7/8 | 8/8 |
| Request Demo | 3/3 | 3/3 | 0/3 | 1/3 |
| **Total** | | | | **143/168** |

All sections match at 1440. The remaining gaps are tablet and mobile spacing, listed in [`design-review.md`](specs/001-trackier-site-recreation/design-review.md). `npm run test:e2e` reports these gaps as failures in `visual.spec.js` until they are fixed.

## Deployment

The live site runs on **Netlify** from [`netlify.toml`](netlify.toml), which sets:
- the build (`npm run build` → `dist/`, Node 22);
- an SPA fallback (`/* → /index.html`, status 200), so direct links to any route work;
- `X-Robots-Tag: noindex, nofollow` on every response;
- one-year immutable caching for the hashed files in `/assets/*`.

```bash
npx netlify-cli login                # once
npx netlify-cli deploy --build --prod
```

To run the route, link and robots checks against a deployed site (quickstart V2, V3 and V16):

```bash
BASE_URL=https://trackier-site-recreation.netlify.app npx playwright test routes links production --project=chromium
```

The Netlify site deploys from this machine with the CLI and is not linked to the GitHub repository. To deploy on every push to `main`, link the repository in the Netlify dashboard (Site configuration → Build & deploy).

**Vercel** works too: [`vercel.json`](vercel.json) provides the same SPA rewrite, `noindex` header and asset caching (`npx vercel --prod`).

## Project structure

```text
├── DESIGN.md / PRODUCT.md      Measured design system and product context (source of truth for tokens)
├── CLAUDE.md                   Project rules: Spec Kit workflow, design skills, fidelity rule
├── .specify/                   Spec Kit config, constitution, extensions.yml (mandatory design-gate hooks)
├── .claude/skills/             The design-gate-* hook skills and Spec Kit commands
├── specs/001-trackier-site-recreation/
│   ├── spec.md, plan.md, tasks.md, research.md, design-research.md, data-model.md, quickstart.md
│   ├── contracts/              routes, forms and visual-verification contracts
│   ├── reference/              frozen reference: screenshots, measurements, states, section-map.json
│   ├── research/               page inventory, content dumps, capture tools
│   ├── design-review.md        every review, finding and decision, page by page
│   └── visual-diff/            comparison reports (report.json committed; PNGs ignored)
├── src/
│   ├── App.jsx                 Routes (Home eager, other pages code-split)
│   ├── pages/                  One component per route, plus the 404 page
│   ├── components/
│   │   ├── layout/             RootLayout, SiteHeader, SiteFooter, RouteError
│   │   ├── navigation/         NavLink (link contract), mega and dropdown menus, MobileNav, lazy MenuPanel
│   │   ├── sections/           Page sections (heroes, tabs, carousels, FAQ, CTA bands, timeline…)
│   │   ├── forms/              Form kit, DemoRequestForm, QuoteWizard, ContactPopupForm
│   │   └── ui/                 Primitives: Button, Picture, Container, Tabs, Accordion, Carousel, Dialog…
│   ├── data/                   Verbatim reference content (pages/*.js, navigation, footer, testimonials, FAQs…)
│   ├── hooks/ lib/             useFormState, useCountUp, useRotatingWord…; link resolution, validation
│   ├── styles/                 tokens.css (Tailwind v4 @theme), base.css, animations.css
│   └── assets/                 Self-hosted reference images + asset-manifest.json, icons/ (inline SVG)
├── scripts/                    Asset fetch/check, capture, compare, section map, reference validation
├── tests/                      unit/, e2e/, visual/
├── netlify.toml / vercel.json  Deployment config
└── docs/ai-workflow.md         AI-assisted workflow log: tools, decisions, deviations
```

## Design system and typography

- **Source of truth:** [`DESIGN.md`](DESIGN.md), measured from trackier.com in headless Chrome on 2026-12-19 and 2026-12-20.
- **Tokens:** [`src/styles/tokens.css`](src/styles/tokens.css) defines Tailwind v4 `@theme` tokens. Tailwind's default palette, type scale and breakpoints are removed, so only measured values exist. One-off measured values appear as arbitrary values with the measurement cited in a comment.
- **Breakpoints:** mobile ≤767 px, tablet 768–1024 px, desktop ≥1025 px, as on the reference.
- **Typeface:** **Figtree** (SIL OFL 1.1) replaces the reference's commercial **Gilroy**, which is not redistributed. Figtree was the closest of nine free candidates: its text widths are within 0.8% of Gilroy's on average, with matching x-height. A metric-matched fallback font prevents layout shift while it loads. Because Figtree is slightly wider, some labels sit a few pixels from their reference positions.

## Recreation notice and asset provenance

- This is a demonstration project, **not affiliated with or endorsed by Trackier**. Trackier's name, copy, logos and images belong to their owners and are reproduced only to show recreation fidelity.
- A one-line notice in the footer of every page, plus `noindex` (header and meta tag), keeps the site from being mistaken for, or indexed as, the real one.
- **Assets:** every image is downloaded once from trackier.com and self-hosted. Nothing hotlinks the reference. [`src/assets/asset-manifest.json`](src/assets/asset-manifest.json) records each file's original URL, the pages that use it, its size and its capture date. `npm run assets:check` enforces this. Inline SVG icons are extracted from the reference markup and listed in [`src/assets/icons/SOURCES.md`](src/assets/icons/SOURCES.md).
- **Forms** (Request Demo, the pricing quote, the chat popup) validate with the reference's own rules. They then show "Please wait…" followed by a success state with a demonstration notice. They make no network requests, and Google reCAPTCHA is omitted.
- **Accessibility vs fidelity:** where the reference's own colours fall below WCAG contrast (brand-pink inline links, white on green), the reference look is kept and the conflict is recorded in `design-review.md`. Changes that don't alter the look are applied in full: semantics, focus styles, keyboard support, reduced motion.

## AI-assisted workflow

Everything was built through Spec Kit with mandatory design-skill gates. [`docs/ai-workflow.md`](docs/ai-workflow.md) records the tools and skills used, the approval log, deviations and the implementation log.
