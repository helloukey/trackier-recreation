# Contract: Routes and Links

These are the public URLs this site exposes to visitors and crawlers, and the rules every link must follow. The contract tests in `tests/e2e/routes.spec.js` and `tests/e2e/links.spec.js` check them (SC-003).

## In-scope routes (FR-011)

Paths mirror the reference, with trailing slashes. A request without the trailing slash redirects to the canonical path.

| Route | Page component | `<title>` (verbatim from the reference) | Header theme | Spec |
|---|---|---|---|---|
| `/` | `HomePage` | Partner Marketing Platform for Performance-Driven Growth | `onDark` | US1 |
| `/performance-marketing-software/` | `PerformanceMarketingPage` | Best Performance Marketing Software for Marketers \| Trackier | `onLight` | US2 |
| `/affiliate-tracking-software/` | `AffiliateTrackingPage` | Affiliate Tracking Software with Real-Time Insights \| Trackier | `onLight` | US2 |
| `/affiliate-marketing-platform/` | `AffiliatePlatformPage` | Affiliate Marketing Platform - Trackier | `onLight` | US2 |
| `/pricing/` | `PricingPage` | Trackier Pricing \| Flexible & Cost-Effective Business Plans | `onDark` | US4 |
| `/about-us/` | `AboutPage` | About Trackier \| Our Story, Commitment, Journey & Innovation | `onDark` | US5 |
| `/request-demo/` | `RequestDemoPage` | Request Demo \| Experience Trackier Partner Platform | `onLight` | US3 |
| `*` (anything else) | `NotFoundPage` | Page not found \| Trackier Recreation | `onLight` | Edge case "Unknown in-site URL" |

Header themes were read from `reference/screenshots/<page>@1440.png` on 2026-12-20. `onLight` has dark nav text, a filled dark Request Demo and an outlined dark Free Trial. At 1024 px and below, both themes hide the header CTAs (spec FR-003).

**Every page**:
- loads directly by URL and on refresh (the hosting rewrite sends all paths to `index.html`);
- renders `<meta name="robots" content="noindex, nofollow">`;
- is served with an `X-Robots-Tag: noindex` header (FR-043).

## Link rules

| Link target | How it is rendered | Example |
|---|---|---|
| An in-scope route | `<Link to="/pricing/">` (client-side navigation) | Header "Pricing", every "Request Demo", "Book a Demo" and "Book A Demo" |
| A reference page **outside** scope (FR-012) | `<a href="https://trackier.com/<path>">`, **same tab, as on the reference (85 of 85 reference links)**, with a visually hidden suffix "(on trackier.com)". No visible glyph | "Free Trial" (`/free-trial/`), "Contact Us", industry "Learn More", footer Platform/Solutions/Resources links, "View Open Roles" (`/career/`), "Read case studies", "Discover Trackier MCP" |
| A third party | `<a href="<reference URL>" rel="noopener noreferrer">`, adding `target="_blank"` plus the hidden suffix "(opens in a new tab)" **exactly where the reference uses `_blank`** | New tab: footer social icons, Knowledge Base, both API docs, Trackier Academy. Same tab: the YouTube "Watchroom" link in the Resources menu |
| An in-page action | `<button type="button">` | "Explore the Platform" (opens the video dialog), the chat button, menu toggles, tabs, accordion headers, carousel dots |

**Forbidden**:
- `href="#"`;
- empty `href`;
- `javascript:` URLs;
- `onClick` on non-interactive elements;
- links to `trackier.com/wp-*` asset paths (FR-010 and FR-045).

### Mapping of reference relative links

Reference links that point to in-scope pages with variant paths (for example `/request-demo`, `/request-demo/`, `https://trackier.com/affiliate-tracking-software/`, `/pricing`) are normalised to the canonical internal route.

The industry "Learn More" links on the homepage point to `/ecommerce/`, `/fintech/` and so on, as on the reference. They are reproduced as reference links to those exact URLs.

## Not-found page

- Shows the site header and footer and a short message.
- Has a "Back to homepage" link (`/`).
- Renders `<meta name="robots" content="noindex">`.
- Its copy is minimal and in the reference's voice (FR-016 allows text for recreation-specific states).
