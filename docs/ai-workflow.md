# AI-Assisted Development Workflow Log

Constitution Principles VII and X require this log. All code, content data, tests and documentation in this repository were generated through AI tooling. The developer directed the work, set the scope and pace, and approved each decision listed below.

**Outcome (2026-12-20):** all seven in-scope pages are built and deployed at https://trackier-site-recreation.netlify.app. 143/168 sections are within ±5% of the reference across four widths (every section matches at 1440). 88 unit tests and 116 end-to-end tests pass, the latter covering axe, links, console errors and overflow. Open items are listed at the end.

## Tools and skills

| Tool / skill | Role | Phases |
|---|---|---|
| Claude Code (Claude Opus 5.5) | Generates the specs, plans, tasks and code; runs the research tooling | All |
| GitHub Spec Kit 1.2.5 (`/speckit-*`) | Constitution → specify → clarify → plan → tasks → checklist → analyze → implement | All |
| `.specify/extensions.yml` design gates (`design-gate-*`) | Mandatory hooks that call the design skills at each phase | specify, plan, tasks, implement |
| Impeccable (plugin; hook on every edit) | DESIGN.md / PRODUCT.md format; craft floor; critique, audit and polish gates | plan, implement, review |
| UI UX Pro Max | Rules for React, Tailwind and UX (never for choosing a look) | plan, implement |
| vercel-react-best-practices, vercel-composition-patterns | Performance and component-API rules | plan, implement, review |
| web-design-guidelines | Interface-guideline review | review |
| Headless Chrome via the DevTools protocol (`specs/…/research/tools/`) | Reference capture: screenshots, computed styles, states | plan, verification |
| Playwright (installed Chrome + WebKit) | Recreation capture (`scripts/capture-recreation.mjs`), e2e tests, axe via `@axe-core/playwright` | implement, verification |
| pixelmatch + pngjs | Screenshot diffs and pixel sampling of reference colours | implement, verification |
| Vitest + Testing Library | Unit tests (tokens, link rules, validators, wizard reducer, counters) | implement |
| `impeccable detect` (CLI) | Deterministic anti-pattern scan of `src/` and of the rendered pages | implement, review |
| GitHub CLI, Netlify CLI | Private repository; production deploy (both at the developer's request) | delivery |

## Spec Kit artifacts

`.specify/memory/constitution.md` (v1.0.1) · `specs/001-trackier-site-recreation/`:
- spec.md
- plan.md
- research.md
- design-research.md
- data-model.md
- contracts/
- quickstart.md
- tasks.md
- checklists/
- reference/
- research/

## How each Spec Kit phase was used

| Phase | Command | What it produced |
|---|---|---|
| Constitution | `/speckit-constitution` | 10 principles (fidelity, design skills, anti-slop, engineering, responsive, functional completeness, AI-first, verification, scope, delivery); PATCH 1.0.1 |
| Specify + clarify | `/speckit-specify`, `/speckit-clarify` | `spec.md` with user stories US1–US5, FR-001–FR-045 and SC-001–SC-010; clarifications Q1–Q3 (font, assets, browsers) |
| Plan | `/speckit-plan` | `plan.md`, `research.md`, `design-research.md`, `data-model.md`, `contracts/`, `quickstart.md`; `DESIGN.md` measured from the live site |
| Tasks + checklist + analyze | `/speckit-tasks`, `/speckit-checklist`, `/speckit-analyze` | `tasks.md` (T001–T083), `checklists/`; analyze remediation C1/H3/CHK048 approved 2026-12-20 |
| Implement | `/speckit-implement` (8 sessions) | Phase 1 foundation → shared shell → US1–US5 pages → final audit → Affiliate Tracking page; tasks ticked as completed, with notes on partial work |

## Design-gate hooks (`.specify/extensions.yml`)

All five hooks are mandatory (`optional: false`) and call skills in `.claude/skills/design-gate-*`:

| Hook | Skill | What it does | How it ran |
|---|---|---|---|
| `after_specify` | `design-gate-spec` | Ensures the spec has a measurable Visual Reference section | Once, after specify |
| `before_plan` | `design-gate-plan` | Measures the reference into `DESIGN.md`; gathers React/UX rules into `design-research.md` | Once, before plan |
| `after_tasks` | `design-gate-tasks` | Adds design-token, visual-verification and design-review tasks to `tasks.md` | Once, after tasks |
| `before_implement` | `design-gate-implement` | Loads DESIGN.md, Impeccable context and craft floor, and the React skills | Before every `/speckit-implement` run |
| `after_implement` | `design-gate-review` | Detector, web-design-guidelines, audit, React review, visual comparison; fixes defects | Phase 1 and the shell phase; **deferred by the developer** for the page-building sessions (decision 2026-12-20); then run in the final audit and after the Affiliate Tracking page. Results in `design-review.md` |

The Impeccable plugin's own PostToolUse/Stop hook checked every file edit throughout. Its findings were fixed or justified under the CLAUDE.md fidelity rule. All remaining detector output is advisory: measured one-off font sizes, each cited in its component.

## Developer decisions (approval log)

| Date | Decision | Where recorded |
|---|---|---|
| 2026-12-19 | Constitution ratified with 10 principles | constitution v1.0.0 |
| 2026-12-19 | Both affiliate pages in scope; Request Demo only (Contact Us out of scope) | spec FR-020 and FR-030 |
| 2026-12-19 | Font: a free, close-matching typeface instead of the commercial Gilroy (Figtree chosen by measurement) | spec Clarifications Q1, FR-044 |
| 2026-12-19 | Download and self-host the reference images with their sources recorded | spec Q2, FR-045 |
| 2026-12-19 | Browser matrix: desktop Chrome/Safari/Firefox/Edge plus iPhone Safari and Android Chrome | spec Q3, SC-010 |
| 2026-12-20 | Apply the /speckit-analyze remediation: same-tab links, the Lighthouse profile, keeping the reference contrast | spec "Remediation 2026-12-20" |
| 2026-12-20 | Constitution PATCH 1.0.1: capture tooling in Principle II; "six scope items" in Principle IX | constitution |
| 2026-12-20 | Proceed with implementation while `checklists/recreation.md` is unticked | this log |
| 2026-12-20 | Remove files left by an interrupted earlier setup run (moved to a backup; `node_modules` deleted) and restart Phase 1 cleanly | this log |
| 2026-12-20 | Resume after a context reset: continue Phase 2 from the next incomplete task, without rewriting completed components | tasks.md Phase 2 |
| 2026-12-20 | Time-boxed sessions: build pages first and batch the testing and design reviews into one end-of-project pass (after_implement gate deferred until then) | tasks.md progress notes; this log |
| 2026-12-20 | Homepage first (US1); then Performance + "Affiliate Marketing" (interpreted as `/affiliate-marketing-platform/`); then Pricing, About and "Contact / Request Demo" (Request Demo, per the 2026-12-19 scope decision) | tasks.md |
| 2026-12-20 | Pricing: reproduce the reference's personalised-quote layout; never invent prices or plans (the reference publishes none) | spec FR-017; `pricing.spec` asserts no prices |
| 2026-12-20 | Forms must say clearly that they are local demonstrations | contracts/forms.md demonstration notice (FR-033) |
| 2026-12-20 | Run the comprehensive design and functionality audit; do not add features | design-review.md "Final audit" |
| 2026-12-20 | Build the Affiliate Tracking Software page (it was the only remaining placeholder) | design-review.md addendum |
| 2026-12-20 | Create a private GitHub repository, commit everything, deploy to Netlify | `helloukey/trackier-recreation`; https://trackier-site-recreation.netlify.app |
| 2026-12-20 | Complete README and this log (T081, T082) | README.md; this file |
| — | Pending: shell (G2) and per-page (G3) sign-off rows; whether to keep the recorded contrast conflicts | design-review.md |

## Deviations from the plan

| Date | Planned | Actual | Reason |
|---|---|---|---|
| 2026-12-20 | ESLint 10.17 | **ESLint 9.39.5** | `eslint-plugin-jsx-a11y` 6.10.2 supports ESLint up to v9. Forcing it with `legacy-peer-deps` was rejected |
| 2026-12-20 | jsdom 31.3 | **jsdom 27.4.0** | jsdom ≥30 needs Node ^22.22 or ^24.15 (undici uses `zlib.createZstdDecompress`). The installed Node versions are 23.7 and 22.13 |
| 2026-12-20 | `npm install` | `npm ci` for installs; npm ≥ 12 to change dependencies | npm 11.5.2's resolver crashes (`edgesOut`) on vitest's optional peer set |
| 2026-12-20 | Fonts via the fontsource CSS import | The same fontsource files are copied to `public/fonts/` (`scripts/copy-fonts.mjs`) | They need a stable URL so `index.html` can preload them (LCP) |
| 2026-12-20 | Deploy to Vercel (`npx vercel`) | Netlify (`netlify.toml` mirrors `vercel.json`) | Developer asked for Netlify |
| 2026-12-20 | Recreation capture over raw CDP (as `research/tools/capture.mjs`) | Playwright with the installed Chrome (`channel: 'chrome'`) | Same browser, UAs, metrics and wheel-scroll procedure with less code; screenshots use the full-height-viewport method (T032a) |
| 2026-12-20 | Carousels paused / hero word fixed by the capture script | `reducedMotion: 'reduce'` in the capture context | The app already disables autoplay and word rotation under reduced motion, so no test-only hooks ship in the app |
| 2026-12-20 | `section-map.json` maps each inventory id to reference indices | Entries pair one or more ids with one or more indices (both summed) | The reference wraps several inventory sections in one container; it also became the canonical `data-section` id list for the non-Home pages |
| 2026-12-20 | Performance: four alternating MediaRows (T049) | `SolutionSlides`, one slider | The reference renders the four solution rows as a single slider (chevrons + dots in one 665px band) |
| 2026-12-20 | Affiliate Tracking: autoplaying SlideShow (T051) | Static `PartnerSlide` panel | The reference slides widget holds one slide (the extra nodes are loop clones), so it never advances |
| 2026-12-20 | "Request Your Demo Now" links where the reference does | Links to `/request-demo/` | The reference href is `#`, which the link contract forbids |
| 2026-12-20 | intl-tel-input country picker | Native select of 61 countries (India +91 default) | No third-party widget; covers the reference's markets |
| 2026-12-20 | Reference success messages after submit | Recreation-specific "Thank you" + demonstration notice | Observing the real message would mean submitting Trackier's live form (forbidden) |
| 2026-12-20 | Footer column headings as `h4` (reference) | `h2` | Valid heading order (WCAG 1.3.1); same size and weight; accepted under the fidelity rule |
| 2026-12-20 | Hover from `states.json` for nav titles ("no change") | Pink hover | The reference's own CSS rule turns the title text pink; states.json measured the container |
| 2026-12-20 | Vite default asset inlining | `build.assetsInlineLimit: 0`; menu panels in a lazy chunk | Main bundle 345 → 169 KB gzip (90 logos were inlined as base64) |
| 2026-12-20 | Brand-pink inline links meet `link-in-text-block` | Kept as the reference; underline on hover/focus; axe allows `.text-inline-link` for that rule only | Recorded contrast conflict (spec remediation CHK048) |
| 2026-12-20 | Full browser matrix and Lighthouse before sign-off (T075, T078) | Chromium + mobile-safari only; Lighthouse not run | Time-boxed sessions; listed as open |

## Manual-edit exceptions

None. Every file was generated or edited through the AI workflow, and the developer made no hand edits to the code. Developer input came through prompts and approvals (approval log above) and the Netlify login approval in the browser.

## Implementation log

| Date | Tasks | Result |
|---|---|---|
| 2026-12-20 | Phase 1 foundation: T001–T009, T012, T015–T020 | Done. Lint clean; 62 unit tests; build passes; 3 Playwright smoke tests; 49/49 headless-Chrome foundation checks; `impeccable detect` clean; design-gate-review PASS (`specs/001-trackier-site-recreation/design-review.md`) |
| 2026-12-20 | Reference data repair | `computed.json` re-measured in one clean run (a concurrent-capture corruption was found and fixed); `--text-page-display-sm` added from the clean data |
| 2026-12-20 | Session resume (new context): T010–T031, T034 found implemented but unticked | Verified (lint, 77 unit, 26 e2e) and ticked. Playwright WebKit installed for the mobile-safari project; 4 failures there led to 2 real fixes (touch tap on hover menus; WebKit dialog focus return) and 2 test-scope corrections |
| 2026-12-20 | T032 visual tooling | `scripts/capture-recreation.mjs`, `compare-screenshots.mjs`, `run-visual.mjs`, `build-section-map.mjs`, `validate-reference.mjs`, `compare-shell.mjs`, `tests/visual/visual.spec.js`; reference screenshots re-validated 28/28 (no re-capture) |
| 2026-12-20 | T033 shell gate G2 | Header/footer exact at 4 widths on `/` and `/pricing/` after fixes (footer box model, social glyphs, mobile toggle, mobile card radius, chat dialog shell); web-design-guidelines and `/impeccable critique` (26/32) run; results in design-review.md. **Awaiting developer sign-off** |
| 2026-12-20 | US1–US5 pages (Home, Performance, Affiliate Platform, Pricing, About, Request Demo) | Built in time-boxed sessions; developer deferred tests/reviews to an end pass |
| 2026-12-20 | Final design + functionality audit | 127/144 sections within ±5%; bundle 345 → 169 KB gzip; 93 e2e incl. axe/link/console/overflow; design-gate-review run; details in design-review.md "Final audit" |
| 2026-12-20 | Affiliate Tracking Software (T046, T051, T052, T055) | Page built from the reference; route scaffold removed. 6/6 sections at 1440. H1 line-height bug fixed on both affiliate pages; vertical tab keyboard support added; `product-pages.spec` written; design-gate-review PASS |
| 2026-12-20 | Repository + production deploy (developer request) | Private GitHub repo `helloukey/trackier-recreation` (default branch `main`; feature branch `001-trackier-site-recreation`). Netlify production: https://trackier-site-recreation.netlify.app (`netlify.toml`: build, SPA fallback, site-wide `X-Robots-Tag: noindex, nofollow`, immutable `/assets/*`). Verified live: 7 routes 200 on direct load, noindex header + meta, asset caching |
| 2026-12-20 | T081, T082 documentation | README completed (setup → preview, scripts, testing, deployment, structure, notice, provenance, typeface); this log completed |
| 2026-12-20 | T083 production checks | Quickstart V2 (7 routes: titles, refresh, 404, slash-less redirects), V3 (link contract, 0 broken images, no console errors, no overflow) and V16 (`X-Robots-Tag` + meta `noindex`, footer recreation notice) all pass on the live Netlify site: 24/24. Playwright now accepts `BASE_URL` for deployed-site runs; `links.spec` gained the broken-image check and waits for the code-split page content |
| 2026-12-20 | Tablet/mobile spacing pass (developer request) | 143/168 → 167/168 sections within ±5% (1 justified capture artefact); desktop unchanged; e2e + axe green; design-gate-review PASS. Not redeployed (developer to decide) |
| 2026-12-20 | Redeploy to Netlify (developer request) | Production now serves the spacing-pass build (same `index-*.js` hash as the local build). Production checks 29/29: routes (V2), links + no broken images (V3), robots/notice (V16), product-page order and CTAs. Two specs hardened for real-network runs (wait for code-split content; 120s limit for the image-loading check) |
| 2026-12-20 | T078 Lighthouse, T075 matrix, sign-off rows; redeploy (developer request) | Lighthouse 7 routes × desktop/mobile on production: gate G8 passes. Image fixes (home decor aspect ratio → CLS 0, Pricing hero eager, PNG → AVIF, integrations srcset, badges at 2×) deployed at b0a24b8 and re-measured: CLS 0.000 everywhere, About −44% weight. Matrix: 5 projects green (318 passed). Production checks 24/24. Real-device checklist and sign-off rows await the developer |

## Open items

| Item | Where tracked |
|---|---|
| Browser matrix: firefox, webkit desktop, mobile-chrome, real devices (T075) | tasks.md audit table |
| Lighthouse on the production build (T078); responsive AVIF/WebP via imagetools (T077) | tasks.md |
| Developer sign-off rows (shell G2, pages G3) | design-review.md |
| Netlify ↔ GitHub link for automatic deploys (optional) | README "Deployment" |
