---
name: design-gate-tasks
description: Spec Kit after_tasks design gate for this recreation project. Runs automatically when /speckit-tasks finishes (registered in .specify/extensions.yml); adds the design-system, visual-verification and design-review tasks to tasks.md. Not for general use.
---

# Design gate: tasks

Purpose: turn the design skills into concrete, ordered tasks so `/speckit-implement` cannot skip them.

1. Get the paths: run `.specify/scripts/bash/check-prerequisites.sh --json --paths-only` and read `FEATURE_DIR`. Read `tasks.md`, `plan.md` and `design-research.md`.
2. Make sure each item below exists, adding any that are missing. Match the existing tasks.md format exactly (`- [ ] T0NN [P?] [USn?] Description with file path`). Renumber task IDs so they stay in sequence, and keep the dependency order valid.

**Setup / Foundational (before any user story):**
- Implement the design tokens from DESIGN.md as CSS custom properties and/or theme config. Name the exact file.
- Load fonts as measured, using the framework's font optimisation with no layout shift.
- Build the base layout primitives (container, grid, section spacing) and global styles from the token map.

**Inside each user story phase, after its implementation tasks:**
- Visual verification: render the story's pages at every breakpoint in the spec, compare them with `FEATURE_DIR/reference/` screenshots (using the Claude in Chrome tools, or the `webapp-testing` skill if Python Playwright is available), and log the differences in `FEATURE_DIR/design-review.md`.
- States: check every interactive state listed in the spec (hover, focus-visible, open/closed, error) and reduced motion.

**Final Polish phase:**
- `npx impeccable detect <src dir>`: fix the findings, or justify them under the fidelity rule.
- `/web-design-guidelines` review of every UI file changed.
- `/impeccable audit`: accessibility, performance and responsive checks.
- `/impeccable polish`, limited to fidelity (no change to the source's look).
- `vercel-react-best-practices` review of all components (re-renders, bundle size, images, data fetching).
- A final side-by-side visual comparison at all breakpoints, with sign-off recorded in `design-review.md`.

3. Report the task IDs you added and hand control back.
