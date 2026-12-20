---
name: design-gate-spec
description: Spec Kit after_specify design gate for this recreation project. Runs automatically when /speckit-specify finishes (registered in .specify/extensions.yml); not for general use.
---

# Design gate: specification

Purpose: make sure the feature spec captures everything a pixel-faithful recreation needs, so later design skills have something concrete to check against. Stay at the "what", not the "how": no frameworks, libraries or file names.

1. Get the active feature's paths: run `.specify/scripts/bash/check-prerequisites.sh --json --paths-only` from the repo root and read `FEATURE_SPEC`.
2. Read the spec. Make sure it has a section titled `## Visual Reference` with the items below. Add or complete it, marking anything you cannot know with `[NEEDS CLARIFICATION: …]` instead of guessing:
   - **Source pages**: the exact live URL for every page or section in scope.
   - **Breakpoints to match**: the default is 375, 768, 1280 and 1440 px wide, unless the spec says otherwise.
   - **States and interactions**: navigation and menus (desktop and mobile), hover and focus, dropdowns, accordions, tabs, carousels, sticky elements, forms and their validation messages, modals.
   - **Motion**: scroll reveals, transitions and animated elements, plus how they behave under `prefers-reduced-motion`.
   - **Assets**: logos, imagery, icons, illustrations, video and fonts, and where each comes from (licensing questions go to clarification).
   - **Fidelity acceptance criteria**, written so they can be measured. For example: "at each listed breakpoint, a screenshot of the recreation matches the source in layout, typography, colour and spacing, with differences recorded and justified in design-review.md."
   - **Quality floor**: WCAG 2.1 AA, keyboard operable, no layout shift on load, and target Core Web Vitals.
3. Make sure every user story's acceptance scenarios include at least one visual check ("Given the page at 375 px, Then it matches the source mobile layout") alongside the behaviour checks.
4. Report what you added in 3 to 6 lines, then hand control back to the Spec Kit command.
