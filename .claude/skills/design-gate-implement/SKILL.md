---
name: design-gate-implement
description: Spec Kit before_implement design gate for this recreation project. Runs automatically before /speckit-implement (registered in .specify/extensions.yml); loads the design and React skills that govern how UI code is written. Not for general use.
---

# Design gate: before implementation

Purpose: load the design context into this session before any UI code is written, so it guides the code from the first file.

1. Read `DESIGN.md`, `PRODUCT.md` (if present), `FEATURE_DIR/design-research.md` and the design rules in `CLAUDE.md`. Get `FEATURE_DIR` from `.specify/scripts/bash/check-prerequisites.sh --json --paths-only`.
2. Load these skills and keep their rules active for the whole implementation:
   - `impeccable`: load its project context, and read its `reference/craft-floor.md` before the first UI edit.
   - `vercel-react-best-practices` and `vercel-composition-patterns`: for every component written.
   - `ui-ux-pro-max`: look up stack and UX rules with `search.py --stack <stack>` whenever you build a pattern not yet covered in design-research.md.
   - `vercel-react-view-transitions`: only if the plan includes view or route transitions.
3. Confirm that the Impeccable design hook is active. It runs after every Edit/Write and at Stop. Its findings must be handled (fixed, or justified under the fidelity rule), never ignored.
4. Say in one line which skills are loaded, then hand control back to `/speckit-implement`.

Rules while implementing:
- Use token values only. Hard-coded colours, sizes or spacing that duplicate a token are defects.
- Visually check each user story against `FEATURE_DIR/reference/` before marking its tasks `[X]`.
