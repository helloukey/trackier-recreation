# Product
<!-- impeccable:product-schema 1 -->

## Platform
web

## Stack
React + Vite (JavaScript), Tailwind CSS, React Router, Lucide React; Framer Motion only where reference motion needs it; static hosting on Vercel or Netlify. Chosen by the developer in the `/speckit-plan` brief, 2026-12-19.

## Users
- **Primary**: the developer and their reviewers, who will judge the recreation side by side against trackier.com.
- **Simulated audience**: the reference site's own visitors, such as performance-marketing, affiliate and partnership managers at brands, ad networks and agencies. They are evaluating a partner-marketing platform, and their next step is to book a demo or get a pricing quote.

## Product Purpose
A high-fidelity, unofficial recreation of seven public pages of trackier.com: Home, Performance Marketing Software, Affiliate Tracking Software, Affiliate Marketing Platform, Pricing, About Us and Request Demo. It is built entirely with AI-assisted tooling. Success means the recreation and the reference look the same at the same viewport sizes, and every interaction works (see `specs/001-trackier-site-recreation/spec.md`).

## Positioning
This is not a redesign. Trackier's existing identity is the product truth, and the recreation's value is faithfulness backed by evidence (`specs/*/reference/` screenshots and `design-review.md`).

## Operating Context
- Development runs through GitHub Spec Kit (`/speckit-*`), with design hooks in `.specify/extensions.yml`.
- Fidelity is checked against reference screenshots at 375, 768, 1280 and 1440 px, captured on 2026-12-19.

## Capabilities and Constraints
- Forms (the Request Demo form and the two-step Pricing quote) are client-side demonstrations. Nothing is sent to Trackier or any other third party.
- Pricing has no published prices; none may be invented.
- Public reference images are copied and served by the recreation, with each image's original URL recorded. The demo video stays embedded from Vimeo.
- Gilroy (commercial) is replaced by Figtree (SIL OFL), whose measured widths are within 0.8% of Gilroy's.
- The site states it is an unofficial recreation, not affiliated with Trackier, and is set to `noindex`.
- Out-of-scope links open the corresponding trackier.com pages.

## Brand Commitments
Trackier's existing brand applies in full:
- the name and logo, and the fox, rhino, hedgehog and penguin mascots;
- the navy, green and pink palette;
- the copy as published.

These are reproduced, not reinterpreted (constitution Principle I).

## Evidence on Hand
- Page text: `specs/001-trackier-site-recreation/research/page-dumps/`
- Section inventory: `research/page-inventory.md`
- Reference screenshots and computed styles: `specs/001-trackier-site-recreation/reference/`
- Testimonials, ratings, counters and milestones: real, as published on trackier.com. Never invent new ones.

## Product Principles
1. Where the reference is clear, it wins.
2. Every visible control must work.
3. Fix accessibility in ways that don't change the look, and record any visible conflict instead of changing it silently.
4. Never invent content or prices.

## Accessibility & Inclusion
WCAG 2.1 AA wherever it doesn't visibly change the reference. The site must be keyboard operable and respect `prefers-reduced-motion`.
