---
name: design-gate-plan
description: Spec Kit before_plan design gate for this recreation project. Runs automatically before /speckit-plan (registered in .specify/extensions.yml); captures the source site's design system and React guidance the plan must follow. Not for general use.
---

# Design gate: planning

Purpose: before the plan picks an architecture, turn the source site into a measured design system, and collect the React and UX rules the plan must respect. The output goes into `FEATURE_DIR/design-research.md`. `/speckit-plan` must use it in plan.md's Technical Context, Constitution Check and project structure.

Get the paths: run `.specify/scripts/bash/check-prerequisites.sh --json --paths-only` and read `FEATURE_DIR` and `FEATURE_SPEC`.

## 1. Measure the source (source of truth)
Use the Claude in Chrome browser tools on the URLs in the spec's `## Visual Reference`, at each listed breakpoint. Use the page's computed styles rather than guessing from screenshots. Record:
- font families, weights, sizes, line heights and letter-spacing per text role; where the fonts are loaded from
- the colour palette (exact values) and where each colour is used
- spacing scale, container widths, grid and gutters, and the breakpoints the site actually switches at
- border radii, shadows, borders, z-index layers
- motion: durations, easings, and what triggers each animation
- component inventory: every repeated UI pattern and its variants and states

Save full-page screenshots of each page at each breakpoint to `FEATURE_DIR/reference/`. Visual verification later compares against these.

## 2. Write DESIGN.md (Impeccable format)
Write or update `DESIGN.md` at the repo root from the measurements above. Follow the structure in Impeccable's `reference/document.md`, found in the installed impeccable plugin's skill folder. This is a **refinement/preserve** project in Impeccable's terms: DESIGN.md describes the source's existing identity and never replaces it. If `PRODUCT.md` is missing, create it with `/impeccable init`, describing the recreation's purpose and audience.

## 3. Collect implementation rules
- Run `python3 ~/.claude/skills/ui-ux-pro-max/scripts/search.py "<topic>" --stack <react|nextjs|shadcn|html-tailwind>`, using the stack the spec or user chose (ask if it is undecided). Also run `--domain ux` for the interaction patterns in scope: navigation, forms, carousels, accessibility, animation. Use these as **UX and implementation rules only**. Do **not** use `--design-system` or the style and colour recommendations to pick a look: the source already decides that.
- Read the `vercel-react-best-practices` and `vercel-composition-patterns` skills. Note the rules that affect architecture: server/client boundaries, data fetching, bundle splitting, image and font loading, and component APIs (prefer compound components and explicit variants over boolean props).
- If the spec includes route or state transitions, read `vercel-react-view-transitions`.

## 4. Write FEATURE_DIR/design-research.md
Write these sections: Source measurements (or a link to DESIGN.md); Token mapping (each DESIGN.md value becomes a CSS variable or theme key); Component inventory, mapped to planned React components; React architecture rules (with the source skill named for each rule); UX and accessibility rules; Known conflicts (where the source breaks a quality rule, for example low contrast; the decision rule is in CLAUDE.md).

Then return to `/speckit-plan`. The plan must include a **Design System & Tokens** section and a **Design Quality Gates** section that point to this file.
