# Project: website recreation (Spec Kit driven)

Requirements, planning, tasks and implementation all go through GitHub Spec Kit (`/speckit-*`). The design skills are wired into Spec Kit through mandatory hooks in `.specify/extensions.yml`, which run the `design-gate-*` skills in `.claude/skills/`. Do not remove or skip those hooks.

## Design skills and when to use them

| Skill | Use it for | Spec Kit phase |
|---|---|---|
| `ui-ux-pro-max` (global) | Look up UX, accessibility and stack-specific (React/Next/shadcn/Tailwind) rules with `python3 ~/.claude/skills/ui-ux-pro-max/scripts/search.py "<q>" --stack react` or `--domain ux` | plan, implement |
| `impeccable` (plugin) | `document` writes DESIGN.md; `init` writes PRODUCT.md; `audit`, `critique` and `polish` are quality passes; `npx impeccable detect` scans for anti-patterns. Its hook checks every UI edit automatically | plan, implement, review |
| `vercel-react-best-practices` | Performance rules for every React/Next component: re-renders, bundle size, data fetching, images, fonts | plan, implement, review |
| `vercel-composition-patterns` | Component API design: compound components and explicit variants instead of boolean props | plan, implement |
| `vercel-react-view-transitions` | Only when the spec calls for route or state transitions | implement |
| `web-design-guidelines` | Checks UI files against Vercel's Web Interface Guidelines | review |
| `webapp-testing` | Python Playwright screenshots and checks of the local app. Needs `pip install playwright && playwright install chromium`; otherwise use the Claude in Chrome tools | implement, review |
| `design:accessibility-review`, `design:design-critique` (plugin, already installed) | Second opinions when needed | review |

## Fidelity rule: resolving conflicts between skills

This is a recreation. The source site's measured design (`DESIGN.md` plus `specs/*/reference/` screenshots) is the source of truth. When guidance conflicts, apply it in this order:
1. **Source fidelity**: layout, typography, colour, spacing, imagery and motion match the source.
2. **Accessibility and correctness** (WCAG 2.1 AA, Web Interface Guidelines, React correctness). Apply them in full wherever that is invisible (semantics, ARIA, focus-visible, alt text, reduced motion, keyboard support). Where a fix would visibly change the source (for example contrast), keep the source's look and record the conflict in `design-review.md`, unless the user decides otherwise.
3. **Taste guidance** (Impeccable's opinions, ui-ux-pro-max style and palette data): use it only for what the source does not define, such as unobservable states or gaps between breakpoints.

Never use `impeccable bolder|quieter|colorize|delight|overdrive|shape|generate`, `ui-ux-pro-max --design-system`, or style and palette recommendations to change the source's look. Findings from the Impeccable hook must be fixed or explicitly justified under this rule. Never ignore them silently.
