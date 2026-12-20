# Data Model: Trackier Website Recreation

All content is **static data** in plain JavaScript modules under `src/data/`. There is no database, API or persistent state. The data is copied verbatim from `research/page-dumps/` (FR-015 and FR-016), so components hold no hard-coded copy.

The shapes below are the contract between data files and components, documented as JSDoc typedefs in `src/data/types.js`.

## Shared entities

### NavItem (`src/data/navigation.js`)

| Field | Type | Rules |
|---|---|---|
| `label` | string | Exact reference label, e.g. "Who We Are" |
| `href` | string | An internal route from [contracts/routes.md](contracts/routes.md), or an absolute URL |
| `kind` | `'internal'` \| `'reference'` \| `'third-party'` | `reference` means a trackier.com page outside scope (FR-012) |
| `group` | string? | Mega-menu group: `Essential Suite`, `Built for You` or `Best in Class` |
| `icon` | asset import? | Mega-menu item icon taken from the reference |
| `description` | string? | Only if the reference shows one |

The top-level menu has 4 entries: `{ label, href?, children?: NavItem[] }`.
- **Platform**: three groups, each with 5, 6 or 3 items.
- **Pricing**: a direct link.
- **Resources**: 9 items.
- **Why Trackier**: 7 items.

The header CTAs (Free Trial, Request Demo) are separate entries.

### FooterColumn (`src/data/footer.js`)

`{ heading, links: NavItem[] }`. There are 5 columns (Platform 5, Solutions 6, Why Trackier 8, Resources 8, Quick Links 8 links), plus:
- `social: { network, href, label }[]` (5);
- `legal: NavItem[]` (3);
- `copyright` ("©2025 CloudStuff Technology Pvt Ltd.");
- `badges: Image[]` (4);
- `recreationNotice` (FR-043).

### Image (asset record)

| Field | Type | Rules |
|---|---|---|
| `src` | imported module (string, or imagetools `picture` object) | Never a remote URL (FR-045) |
| `alt` | string | Reference alt text when meaningful. Logos use the company name; purely decorative images use `''` together with `aria-hidden` |
| `width`, `height` | number | Required (FR-042, no layout shift) |
| `priority` | `'high'` \| `'lazy'` | Only the hero image of each page is `high` |

### AssetManifestEntry (`src/assets/asset-manifest.json`, generated)

`{ file, originalUrl, usedOn: string[], width, height, bytes, capturedAt: "2026-12-19" }`. There is one entry per downloaded file (FR-045). It is validated in CI: every file under `src/assets` has an entry, and no entry is orphaned.

### Testimonial (`src/data/testimonials.js`)

| Field | Type | Rules |
|---|---|---|
| `id` | string | kebab-case of the person's name, unique |
| `quote` | string | Verbatim. Where the reference shows a shorter variant of a quote on a particular page, `quoteShort` holds it |
| `name`, `role`, `company` | string | Verbatim |
| `photo` | Image? | Present on carousels that show photos |
| `rating` | 5 | Shown as the 5-star graphic where the reference does |

There are 16 testimonials (the full set) and named subsets:
- `homeAccolades`: all 16, in reference order;
- `performance`: 6;
- `requestDemo`: all 16.

### CustomerLogo (`src/data/logos.js`)

`{ id, name, image: Image }`. There are about 90 logos in reference order, plus subsets for each page that uses the strip.

### FaqItem (`src/data/faqs.js`)

`{ id, question, answer: RichText }`. `RichText` is an array of strings and `{ text, href, kind }` link parts, which preserves the reference's inline links, such as "performance marketing platform".

Sets:
- `home`: 5 items;
- `affiliateTracking`: 6 items;
- `affiliatePlatform`: 4 items;
- `pricing`: 5 items, including the reference's out-of-place paragraph about budget capping, which is reproduced as published.

### Rating and Award (`src/data/accolades.js`)

- Ratings: `{ platform: 'G2' | 'Capterra' | 'TrustRadius', score: '4.7/5' | '4.3/5' | '8/10' }`.
- Awards: `Image[]` (4 badges).

## Page entities

### Page (`src/data/pages/<page>.js`)

| Field | Type | Rules |
|---|---|---|
| `route` | string | From contracts/routes.md |
| `title`, `description` | string | The reference `<title>` and meta description |
| `headerTheme` | `'onDark'` \| `'onLight'` | Measured per page |
| `sections` | Section[] | In reference order (FR-015). Rendered by the page component |

### Section

Each section's content is a plain object shaped for its section component. Every section has:

| Field | Type | Rules |
|---|---|---|
| `id` | string | Inventory id, e.g. `home.hero`, `home.industries`. Rendered as `data-section` for height checks (SC-002) |
| `heading` | `{ level: 1–4, text: string \| RichText }` | Heading level must match the reference (FR-015, FR-041) |

Section types and their extra fields:
- **`HomeHero`**: eyebrow, `rotatingWords` (`{ text, color }`), body, CTAs, visual.
- **`IndustryGrid`**: 6 items `{ title, body, icon, href }`.
- **`FeatureTabs`**: 5 items `{ tabLabel, tabIcon, body, subItems: { title, body, icon }[3], illustration }`.
- **`FaqSection`**, **`TestimonialCarousel`**, **`LogoCarousel`**: references to the shared sets.
- **`CtaBand`**: tone, heading, body, CTA, visuals.
- **`FeatureGrid`**: columns, items.
- **`MediaRow`**, **`UseCaseGrid`**, **`StatCounters`**: items of `{ label, value, suffix }`.
- **`LeaderList`**, **`MilestoneTimeline`**: items of `{ year, title, body, icon }`.
- **`CultureCarousel`**, **`QuoteWizard`**, **`DemoRequestForm`**.

### CTA

`{ label, href, kind, variant }`. `variant` is one of the Button variants (design-research.md §3). "Explore the Platform" has `action: 'open-video'` instead of an `href`.

## Form entities

The full field rules and messages are in [contracts/forms.md](contracts/forms.md).

### FormField

| Field | Type | Rules |
|---|---|---|
| `name` | string | Matches the reference field name (`fName`, `lName`, `email` …) |
| `label` | string | Visible label, or the reference placeholder made into an accessible label |
| `type` | `text` \| `email` \| `tel` \| `url` \| `select` \| `radio` \| `checkbox-group` \| `consent` \| `textarea` | — |
| `required` | boolean | As marked `*` on the reference |
| `options` | `{ value, label }[]` | For select, radio and checkbox groups, verbatim |
| `validate` | validator ids | From `src/lib/validation.js` |

### Form state machine (both forms)

```
idle ──submit(invalid)──▶ invalid (focus ErrorSummary) ──edit──▶ idle
idle ──submit(valid)────▶ submitting ("Please wait…", 1200 ms, controls disabled) ──▶ success (demo notice)
```

- Only one submission is allowed (edge case "Repeated submission").
- `success` is terminal for the page session.
- An `error` state exists for parity with the reference, but it is unreachable without a network and is tested by forcing it in the test environment only.

### QuoteWizard state (Pricing)

`{ step: 1 | 2 | 'success', answers: { runPartnerProgram, goals[], manageSolution, heardFrom }, contact: { fName, lName, company, phoneCountry, phone, email, role }, status }`

- Step 1 → 2 requires a valid step 1.
- "Back" returns to step 1 and keeps all answers.
- The state is held in a reducer and never persisted.
