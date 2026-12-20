---
name: design-gate-review
description: Spec Kit after_implement design gate for this recreation project. Runs automatically when /speckit-implement finishes (registered in .specify/extensions.yml); runs the design, accessibility, React and visual-fidelity reviews and fixes what they find. Not for general use.
---

# Design gate: review after implementation

Purpose: an implementation is not done until it passes the design reviews. Run every check, sort what it finds, fix, and run the checks again.

Get `FEATURE_DIR` from `.specify/scripts/bash/check-prerequisites.sh --json --paths-only`. Start the dev server if it is not running.

## Checks (all required)
1. **Anti-pattern scan**: `npx impeccable detect --json <src dir>`.
2. **Interface guidelines**: run the `web-design-guidelines` skill on every UI file changed in this feature.
3. **Audit**: `/impeccable audit` for accessibility, performance and responsive behaviour. Add `/impeccable critique` if a user story is new.
4. **React quality**: go through the changed components against `vercel-react-best-practices` and `vercel-composition-patterns`.
5. **Visual fidelity**: at every breakpoint in the spec, screenshot each page and compare it with `FEATURE_DIR/reference/`. Use the Claude in Chrome tools, or the `webapp-testing` skill if Python Playwright is installed. Also check interactive states and reduced motion.

## Sort each finding
- **Defect** (bug, accessibility failure, a mismatch with the source, a React anti-pattern): fix it.
- **Fidelity conflict**, where the finding flags something the source deliberately does: keep the source's look. Fix whatever is invisible (semantics, ARIA, focus, alt text, reduced motion). Record the decision and, if Impeccable supports it, add an ignore entry.
- **Out of scope**: list it under follow-ups.

## Report
Write `FEATURE_DIR/design-review.md`: the checks you ran, a table of findings (source, finding, classification, action), the visual comparison results for each page and breakpoint, and the remaining follow-ups. Run the checks again after the fixes. The gate passes only when no Defects remain.
