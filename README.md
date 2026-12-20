# Trackier Website Recreation (unofficial)

An **unofficial, non-commercial recreation** of seven public pages of [trackier.com](https://trackier.com/), built entirely with AI-assisted development tooling through [GitHub Spec Kit](https://github.com/github/spec-kit). **Not affiliated with Trackier.** The site is set to `noindex`, and its forms are client-side demonstrations that send nothing anywhere.

> Status: **Phase 1 (foundation)**. The project setup, design tokens, typography, routing and reusable UI building blocks are in place. Pages are route shells only; see `specs/001-trackier-site-recreation/tasks.md`.

## Pages in scope

`/` · `/performance-marketing-software/` · `/affiliate-tracking-software/` · `/affiliate-marketing-platform/` · `/pricing/` · `/about-us/` · `/request-demo/`

## Prerequisites

- **Node** ≥ 22.12, and **Google Chrome** for the reference and recreation capture scripts.
- **npm**: install with **`npm ci`**, which reproduces the committed lockfile and works with npm 11.
  - To **add or change** dependencies, use npm ≥ 12 (for example `npx npm@latest install …`). npm 11.5's resolver crashes on vitest's optional peer set.
- Playwright browsers for the browser matrix, installed once with `npx playwright install`.

## Setup

```bash
npm ci
npm run dev        # http://localhost:5173  (copies the self-hosted Figtree font first)
```

The development-only component kit (tokens and building blocks) is at <http://localhost:5173/__kit/>. It is never included in production builds.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` / `build` / `preview` | Vite dev server, production build (`dist/`), local preview on :4173 |
| `npm run lint` | ESLint (jsx-a11y, react-hooks) |
| `npm run test:unit` | Vitest: design-token parity with `DESIGN.md`, link rules, form logic |
| `npm run test:e2e` / `test:e2e:matrix` / `test:a11y` | Playwright: Chromium only / full browser matrix / axe accessibility (from Phase 2) |
| `npm run visual` | Screenshot comparison against the frozen reference (from Phase 2) |
| `npm run assets:fetch` / `assets:check` | Download reference images with provenance / check the manifest (from Phase 2) |

## Design system

- **Source of truth**: [`DESIGN.md`](DESIGN.md), measured from trackier.com in headless Chrome on 2026-12-19 and 2026-12-20 (`specs/001-trackier-site-recreation/reference/`).
- **Code**: [`src/styles/tokens.css`](src/styles/tokens.css) holds Tailwind v4 `@theme` tokens. Tailwind's default palette, type scale and breakpoints are removed, so only measured values exist.
- **Typeface**: **Figtree** (SIL OFL 1.1) replaces the reference's commercial Gilroy. Its text widths measured within 0.8% of Gilroy's. A metric-matched fallback prevents layout shift during the font swap.
- **Breakpoints**: mobile ≤767px, tablet 768–1024px, desktop ≥1025px, as measured on the reference.

## Deployment

Vercel, using `vercel.json`, which provides the SPA rewrite, `X-Robots-Tag: noindex` and immutable asset caching. Deploys happen only with the developer's approval (tasks T035 and T083). A Netlify fallback will be documented in Phase 8.

## AI-assisted workflow

See [`docs/ai-workflow.md`](docs/ai-workflow.md).

## Live site

Production (unofficial recreation, `noindex`): https://trackier-site-recreation.netlify.app — deployed with Netlify from `netlify.toml`.
