# AI-Assisted Development Workflow Log

Constitution Principles VII and X require this log. All code is generated through AI tooling. The developer directs the work, reviews it and approves decisions.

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

## Manual-edit exceptions

None so far. Every file was generated through the AI workflow.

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
| 2026-12-20 | Repository + production deploy (developer request) | Private GitHub repo `helloukey/trackier-recreation` (default branch `main`; feature branch `001-trackier-site-recreation`). Netlify production: https://trackier-site-recreation.netlify.app (`netlify.toml`: build, SPA fallback, site-wide `X-Robots-Tag: noindex, nofollow`, immutable `/assets/*`). Verified live: 7 routes 200 on direct load, noindex header + meta, asset caching |
