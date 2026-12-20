<!--
Sync Impact Report
- Version change: 1.0.0 → 1.0.1 (PATCH: clarifications only; no principle added, removed or redefined)
- Modified principles:
  * II. Design Excellence Through Installed Skills: the screenshot-capture role now also allows an
    equivalent Playwright or DevTools-protocol capture (the project's `capture` scripts). The role is
    unchanged: reproducible screenshot capture and behavioural checks. (/speckit-analyze finding C2)
  * IX. Scope Control: "six pages" became "six scope items", recording the developer's 2026-12-19
    approval of seven pages, since the Affiliate Marketing item covers two reference pages.
    (Checklist CHK011)
- Added sections: none
- Removed sections: none
- Templates/commands: not modified (Scope Guard). The plan's Constitution Check and design-skill
  table already describe the capture tooling.
- Deferred TODOs: none
-->

# Trackier Website Recreation Constitution

## Core Principles

### I. Reference Fidelity (NON-NEGOTIABLE)

- The live Trackier website (https://trackier.com/) is the primary source of truth for brand identity,
  visual hierarchy, typography, colour palette, spacing, imagery, copy and interactions.
- Values MUST be measured from the reference (computed styles, assets, observed behaviour) and recorded
  in `DESIGN.md` and per-feature `reference/` screenshots before they are implemented.
- The brand MUST NOT be redesigned, reinterpreted or "improved". No design decision may contradict the
  reference; where the reference is silent (unobservable states, gaps between breakpoints), choose the
  option most consistent with the reference and record it as a documented decision.
- When any other principle or skill conflicts with the reference, the reference wins, except for
  invisible accessibility and correctness fixes (see Additional Constraints).

Rationale: the project is judged on how faithfully it reproduces the original, not on new design ideas.

### II. Design Excellence Through Installed Skills

The installed design skills MUST be used at the Spec Kit phases where they apply, each in a defined role:

- **UI UX Pro Max**: design-system structure (token architecture, scales, naming) and UX, accessibility
  and React-stack rules. It MUST NOT be used to choose colours, fonts or styles (no `--design-system`
  look selection); token values come from the reference.
- **Impeccable**: interface composition craft, `DESIGN.md`/`PRODUCT.md` capture, visual audits
  (`audit`, `critique`, `detect`) and fidelity-bounded refinement (`polish`). Its edit hook findings
  MUST be fixed or explicitly justified. Its taste commands (`bolder`, `quieter`, `colorize`,
  `delight`, `overdrive`, `shape`, `generate`) MUST NOT alter the reference look. Impeccable succeeds
  Anthropic's frontend-design skill, which is deliberately not installed to avoid duplicate guidance.
- **Vercel Agent Skills**: `vercel-react-best-practices` (performance), `vercel-composition-patterns`
  (component APIs), `web-design-guidelines` (interface review), and `vercel-react-view-transitions`
  only where the reference has route or state transitions.
- **Screenshot capture and behavioural checks**: the `webapp-testing` skill, Claude in Chrome, or an
  equivalent Playwright or DevTools-protocol capture (the project's `capture` scripts). The role is
  reproducible screenshot capture and behavioural checks, whichever tool performs it.

Rationale: skills only add value when each has a defined role and cannot override the reference.

### III. Anti-AI-Slop Standards

Every visual element MUST trace to the reference or serve a stated purpose. The following are
prohibited unless the reference itself contains them:

- purple/blue gradients; glassmorphism; decorative blobs, glows or glowing backgrounds;
- repetitive three-column feature-card grids; over-rounded cards and buttons;
- generic dashboard illustrations or stock-style imagery not taken from the reference;
- floating decorative elements; animation beyond what the reference does;
- invented or generic marketing copy (use the reference's copy; any new microcopy, such as validation
  messages, MUST match the reference's voice).

`npx impeccable detect` findings for these patterns MUST be resolved before a page is complete.

Rationale: generic AI defaults are the most likely source of drift from the reference.

### IV. Engineering Standards

- UI MUST be built from reusable React components with explicit variants (no boolean-prop
  proliferation); one component per repeated reference pattern.
- All colours, typography, spacing, radii, shadows, breakpoints and motion values MUST come from
  centralised design tokens; hard-coded values that duplicate a token are defects.
- Naming MUST be consistent: PascalCase components, camelCase functions and variables, kebab-case
  asset files, and token names that follow the documented token scheme.
- Duplicated markup or logic across pages MUST be extracted into a shared component or utility.
- Images and assets MUST be optimised (modern formats, explicit dimensions, responsive sizes, lazy
  loading below the fold); fonts MUST load without layout shift.
- Every runtime dependency MUST be justified in the plan; prefer the platform and the chosen framework.

Rationale: maintainability and performance are required, not extras.

### V. Responsive Fidelity

- Desktop, tablet and mobile MUST each be supported, matching the reference's own responsive behaviour:
  breakpoints, reflow, hidden and shown elements, and mobile navigation.
- Menus, forms, buttons and navigation MUST work by touch, pointer and keyboard at every supported width.
- No horizontal overflow or clipped content at any width between the smallest and largest verified
  viewport.

Rationale: fidelity applies at every screen size, not only on desktop.

### VI. Functional Completeness

- Every visible link, button and navigation element MUST perform a meaningful action. No `href="#"`,
  no-op handlers or "coming soon" placeholders.
- Every internal route MUST resolve. Links to pages outside the agreed scope MUST point to the
  corresponding page on the original site, marked as external, rather than to a dead route.
- Dropdowns, mega-menus, accordions, tabs, carousels and modals MUST work, including keyboard and
  focus management.
- Forms MUST validate input on the client with accessible error messages, and MUST show a clear success
  state on valid submission.

Rationale: an interface that only looks finished is not finished.

### VII. AI-First Development

- All implementation code MUST be generated or modified through AI coding tools, within the Spec Kit
  workflow (`/speckit-specify` → `plan` → `tasks` → `implement`).
- The developer directs the work, inspects references, reviews generated code and approves
  implementation decisions. Approval points MUST be recorded.
- Manual edits outside the AI workflow MUST NOT be made silently. Any exception MUST be logged with a
  reason in the AI workflow log (`docs/ai-workflow.md`).

Rationale: the AI-assisted process is itself a deliverable and must be auditable.

### VIII. Verification Before Completion (NON-NEGOTIABLE)

- A page is complete only after it has been compared screenshot-against-screenshot with the reference
  at identical viewport dimensions: 375, 768, 1280 and 1440 px wide by default, plus any the spec adds.
- Each comparison MUST check typography, alignment, spacing, image crops, section heights, colours and
  interactive states. Results and justified deviations MUST be recorded in the feature's
  `design-review.md`.
- Responsive and functional tests (navigation, routes, forms, interactive components) MUST pass.
- Compiling, rendering or passing lint is not evidence of completion.

Rationale: fidelity claims must be backed by evidence.

### IX. Scope Control

- The initial scope is six scope items of the reference site, named in the first feature specification.
  On 2026-12-19 the developer approved seven pages: the Affiliate Marketing item covers two
  reference pages.
- Adding pages, features or behaviour beyond the reference requires a written justification and an
  explicit amendment to the spec, approved by the developer.
- Work that does not serve an in-scope page MUST NOT be started.

Rationale: depth of fidelity on a small, fixed set of pages matters more than breadth.

### X. Delivery Standards

The project is delivered only when all of the following exist:

- complete source code in the repository;
- a responsive production build that builds without errors;
- working navigation and interactions on the deployed build;
- `README.md` with prerequisites, setup, development, build and deployment instructions;
- a deployed website reachable by URL;
- documentation of the AI-assisted development workflow (`docs/ai-workflow.md`): tools, skills, prompts
  and phases used, approval points, and deviations.

Rationale: the result must be runnable, reviewable and explainable by someone else.

## Additional Constraints

- **Stack**: React-based. The framework, styling approach and hosting are chosen in `/speckit-plan` and
  justified against Principles IV and X.
- **Accessibility**: WCAG 2.1 AA wherever it does not visibly change the reference. Semantics, ARIA,
  visible focus, alt text, keyboard operation and `prefers-reduced-motion` support are mandatory.
  Visible conflicts (for example reference colour contrast) keep the reference look and are recorded in
  `design-review.md` for a developer decision.
- **Performance**: no layout shift from fonts or images. The production build SHOULD reach a Lighthouse
  score of 90 or higher for Performance, Accessibility and Best Practices on desktop; shortfalls MUST be
  explained in `design-review.md`.
- **Recreation integrity**: this is an unofficial recreation, not affiliated with Trackier.
  - The README and the deployed site MUST state this. On the site this is a minimal footer note, which
    is the only permitted addition to the reference design.
  - The deployment MUST set `noindex`.
  - Forms MUST NOT send data to Trackier or any third party, and MUST NOT store personal data.
  - Third-party trademarks and assets are used only to reproduce the reference for this project.

## Development Workflow & Quality Gates

- All work goes through Spec Kit. The mandatory design hooks in `.specify/extensions.yml` MUST NOT be
  disabled without a constitution amendment:
  - after `specify`: `design-gate-spec`, a measurable Visual Reference section;
  - before `plan`: `design-gate-plan`, which records the reference in `DESIGN.md` and writes
    `design-research.md`;
  - after `tasks`: `design-gate-tasks`, which adds token, verification and review tasks;
  - before `implement`: `design-gate-implement`, which loads the design and React skills;
  - after `implement`: `design-gate-review`, which runs detect, guidelines, audit, React review and the
    visual comparison.
- The `/speckit-plan` Constitution Check MUST explicitly confirm Principles I–X. Violations go in
  Complexity Tracking with a justification, or block the plan.
- `/speckit-analyze` SHOULD be run before `/speckit-implement` to catch spec, plan and tasks drift.
- A task is marked done only when its verification (Principle VIII) is recorded. A user story is done
  only when `design-review.md` lists no open Defects for it.

## Governance

- This constitution supersedes all other project guidance. `CLAUDE.md` provides runtime guidance and
  MUST stay consistent with it; on conflict, this document wins until it is amended.
- Amendments are made only through `/speckit-constitution`, with a Sync Impact Report and developer
  approval.
- Versioning follows semantic versioning:
  - MAJOR: a principle is removed or redefined;
  - MINOR: a principle or section is added or materially expanded;
  - PATCH: wording or clarification only.
- Compliance is checked at every plan (Constitution Check), at every task review, and in each feature's
  `design-review.md`. Unjustified non-compliance blocks completion.

**Version**: 1.0.1 | **Ratified**: 2026-12-19 | **Last Amended**: 2026-12-20
