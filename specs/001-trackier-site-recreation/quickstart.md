# Quickstart: Run and Validate the Trackier Recreation

This guide covers how to run the site and how to prove it works. Implementation details live in `tasks.md`. The planned commands below are defined in `package.json` during Phase 1.

## Prerequisites

Confirm the full list in [plan.md → Prerequisites to Confirm at H0](plan.md#prerequisites-to-confirm-at-h0-speckit-analyze-m5): Vercel login, real devices, a second agent lane, network access. The minimum to run locally is:

- Node ≥ 22.12 and npm.
- Google Chrome. It is used by the capture scripts and by Playwright's Chromium.
- Run `npx playwright install` once to get Firefox and WebKit for the browser matrix.

## Setup

```bash
npm install
npm run assets:fetch      # one-time: downloads in-scope reference images to src/assets + writes asset-manifest.json
npm run assets:check      # every asset has provenance; no runtime trackier.com/wp-content URLs
npm run dev               # http://localhost:5173
```

## Validation scenarios

Run these against `npm run build && npm run preview` (http://localhost:4173) unless noted otherwise.

| # | Scenario | Command or steps | Expected outcome | Spec |
|---|---|---|---|---|
| V1 | Tokens match DESIGN.md | `npm run test:unit -- tokens` | Every frontmatter token is present in `tokens.css` with the same value | G1, FR-006 |
| V2 | All routes resolve, including on direct load | `npm run test:e2e -- routes` | 7 routes render the right `<title>`; refreshing works; an unknown path shows the 404 page with header and footer | FR-011, edge cases |
| V3 | No broken links or images | `npm run test:e2e -- links` | 0 broken internal links, 0 broken images, 0 `#` or empty hrefs; out-of-scope links point to trackier.com | SC-003, FR-010, FR-012 |
| V4 | Navigation works by mouse, touch and keyboard | `npm run test:e2e -- navigation` | Platform mega-menu shows 3 groups; dropdowns open on hover, click and Enter; Escape and outside click close them; the mobile menu at ≤1024 px works (compact dropdown, no header CTAs, no scroll lock, as on the reference) | FR-001 to FR-003, SC-004 |
| V5 | Homepage flow | `npm run test:e2e -- home` | 9 sections in order; tabs switch (accordion at ≤767 px); FAQ expands; video dialog traps and returns focus | US1 |
| V6 | Product pages | `npm run test:e2e -- product-pages` | All sections of the 3 pages; nested tabs and carousels work; CTAs route correctly | US2 |
| V7 | Request Demo form | `npm run test:e2e -- request-demo` | An empty submit focuses the error summary; `jane@gmail.com` with no valid company website is rejected with "Please enter your work email"; valid input shows "Please wait…" and then success with the demonstration notice in under 3 s; a double click submits once | US3, SC-005 |
| V8 | Pricing quote wizard | `npm run test:e2e -- pricing` | Step 1 is blocked until answered; Back keeps the answers; success shows "Request Received, Thanks!" and the notice; no prices anywhere on the page | US4, FR-017, FR-035 |
| V9 | About page | `npm run test:e2e -- about` | Counters end at 100+, 500+, 1500+, 10 Billion Clicks, 300+ and 20+ (immediately under reduced motion); the culture carousel works; all 9 milestones are present | US5 |
| V10 | Accessibility | `npm run test:a11y` | 0 critical or serious axe violations, apart from those recorded in design-research §6 | SC-006 |
| V11 | Overflow | `npm run test:e2e -- overflow` | No horizontal scroll at 320, 375, 768, 1024, 1280, 1440 or 1920 px | SC-008, FR-040 |
| V12 | Browser matrix | `npm run test:e2e:matrix` | V2–V9 pass on Chromium, Firefox, WebKit, Mobile Safari and Mobile Chrome. Real-device checks (iPhone Safari, Android Chrome) are logged in `design-review.md` | SC-010 |
| V13 | Visual fidelity | `npm run visual -- --page home` (or `--all`) | `visual-diff/<page>@<width>/report.json` shows every section within 5% of the reference height (or justified), and matching typography and colours. Review `recreation.png` against `reference/screenshots/<page>@<width>.png` and `diff.png`, then sign off in `design-review.md` | SC-001, SC-002, SC-009 |
| V14 | Performance | On the production URL (or `vite preview`): `npx lighthouse <url> --preset=desktop` and `npx lighthouse <url>` (default mobile throttling) | Every route on both profiles: LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms; desktop Performance, Accessibility and Best Practices ≥ 90, or the shortfall explained | SC-007 |
| V15 | Design audit | `npx impeccable detect src/`; `/impeccable audit`; `/web-design-guidelines` on `src/components` | Every finding fixed or justified in `design-review.md` | Constitution II and III, G4–G6 |
| V16 | Robots and notice | `curl -sI <deployed-url>/pricing/ \| grep -i x-robots`; view the page source; look at the footer | `noindex` header and meta tag present; the recreation notice is visible in the footer | FR-043 |

## Deploy

```bash
npm run build
npx vercel            # preview (end of Phase 2)
npx vercel --prod     # production (Phase 7, after G4–G8)
```

Deploying publishes the site, so the developer runs it or approves it explicitly. To deploy on Netlify instead, see the README.

## Done means

- All of V1 to V16 pass.
- `design-review.md` contains a signed-off row for each page at each width.
- `docs/ai-workflow.md` and the README are complete (constitution X).
