# Feature Specification: Trackier Website Recreation (Six Scope Items, Seven Pages)

**Feature Branch**: `001-trackier-site-recreation`

**Created**: 2026-12-19

**Status**: Draft

**Input**: User description: "Build a high-fidelity, responsive recreation of the Trackier marketing website (https://trackier.com/): Homepage, Performance Marketing, Affiliate Marketing, Pricing, About Us, and Contact / Request Demo, reproducing visual identity, structure, content hierarchy, UX and key interactions. Recreation, not redesign."

**Research basis**: [research/page-inventory.md](research/page-inventory.md) holds the verified URLs, navigation labels and a section-by-section inventory. [research/page-dumps/](research/page-dumps/) holds the full page text. Both were captured 2026-12-19.

## Clarifications

### Session 2026-12-19

- Q: Which font should the recreation use, given that Trackier's typeface (Gilroy 400/500/600/700) is a commercial font that needs a paid licence? → A: Option C. Use a free, open-licence font with closely matching proportions, and record the difference as a justified deviation. Type sizes, weights and spacing still come from the reference.
- Q: Should the recreation download Trackier's public images and serve its own optimised copies, or load them directly from trackier.com? → A: Option A. Download every in-scope public image once, record where each came from, and serve optimised copies from the recreation. The demo video stays embedded from its original host.
- Q: Which browsers and devices must the finished site be tested on before a page counts as complete? → A: Option B. Screenshot comparisons are made in desktop Chrome. Behaviour and layout are checked in the latest Chrome, Safari, Firefox and Edge on desktop, plus Safari on iPhone and Chrome on Android.

### Remediation 2026-12-20 (after `/speckit-analyze`, developer-approved defaults)

- Link targets (finding C1) → match the reference link by link. Reference pages open in the **same tab**; third-party links open in a new tab where the reference does (FR-012).
- Performance measurement profile (H3) → Lighthouse desktop preset for desktop, and Lighthouse's default mobile throttling (simulated slow 4G, 4× CPU slowdown) for mobile, both run against the production build (SC-007).
- Contrast conflicts (CHK048) → keep the reference look and record each conflict (FR-041 default). The developer may override per item in `design-review.md`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Explore Trackier from the Homepage (Priority: P1)

A marketer arrives on the homepage. They read the value proposition, see who uses Trackier, compare the industries and platform features, read reviews and the FAQ, and either book a demo or use the navigation to go deeper. The header, mega-menu and footer they use here are the same on every page.

**Why this priority**: The homepage and the shared header and footer are the site's entry point and identity. With only this story built, there is already a credible single-page recreation.

**Independent Test**: Open the homepage at each reference viewport. Compare every section in inventory §3.1 with the reference screenshots. Operate the mega-menu, the dropdowns, the feature tabs and accordion, the testimonial carousel, the FAQ accordion, the video modal and every link.

**Acceptance Scenarios**:

1. **Given** the homepage at 1440 px, **When** it loads, **Then** all 9 sections from inventory §3.1 appear in the reference order, with the reference headings, copy and imagery, and the layout matches the reference screenshot.
2. **Given** the desktop header, **When** the visitor opens "Platform", **Then** a mega-menu shows the groups Essential Suite, Built for You and Best in Class with the reference links. "Resources" and "Why Trackier" open dropdowns the same way.
3. **Given** the homepage at 375 px, **When** the visitor opens the menu control, **Then** a mobile navigation shows every top-level item and their child links. It opens and closes by touch and keyboard, and it matches the reference mobile layout.
4. **Given** the "Elevate Partnerships, Amplify Performance" section, **When** the visitor selects each of the 5 features, **Then** that feature's description, 3 sub-features and illustration are shown, matching the reference control (tabs on desktop, accordion where the reference uses one).
5. **Given** the FAQ, **When** the visitor activates a question, **Then** its answer expands, and it collapses again when activated a second time.
6. **Given** "Explore the Platform", **When** it is activated, **Then** a modal opens containing the product-demo video. Escape, the close control or the backdrop closes it, and focus returns to the trigger.
7. **Given** any link to a page outside this project's scope (for example an industry "Learn More" link), **When** it is activated, **Then** the matching page on trackier.com opens, and the link is identifiable as external.

---

### User Story 2 - Evaluate the product on Performance Marketing and Affiliate pages (Priority: P1)

A marketer who chose "Performance Marketing Software" or the affiliate product in the menu reads the product positioning, switches between feature tabs, sees product screenshots, testimonials and integrations, and then requests a demo or a free trial.

**Why this priority**: These are the two product pages named in scope, and they carry the core product story.

**Independent Test**: Open each of the three product pages at each reference viewport. Check every section in inventory §3.2, §3.3a and §3.3b, operate the tabs, carousels and accordions, and follow every CTA.

**Acceptance Scenarios**:

1. **Given** `/performance-marketing-software/`, **When** it loads, **Then** all 10 sections from inventory §3.2 appear in reference order: hero, logo strip, value strip, 5-tab section, testimonials, 6-feature grid, 4 solution rows, integrations and final CTA.
2. **Given** the 5-tab section, **When** the visitor selects a tab, **Then** that tab's copy and dashboard screenshot are shown and the other tabs' content is hidden.
3. **Given** `/affiliate-tracking-software/` or `/affiliate-marketing-platform/`, **When** it loads, **Then** every section of that reference page (inventory §3.3a or §3.3b) is present in order, including the partner-management slides on the first and the use-case cards and key-feature blocks on the second.
4. **Given** either product page, **When** the visitor activates "Request Demo" or "Free Trial", **Then** "Request Demo" goes to the recreated Request Demo page, and "Free Trial" goes to the Trackier free-trial page as an external link.
5. **Given** either product page at 375 px and at 1440 px, **When** it is compared side by side with the reference screenshot at the same size, **Then** the section order, typography, colours, spacing and image crops match, and any difference is recorded and justified.

---

### User Story 3 - Request a demo (Priority: P1)

A prospect fills in the demo request form, gets immediate guidance on any invalid field, and after a valid submission sees a clear confirmation. The confirmation states that this recreation does not send the request to Trackier.

**Why this priority**: Every primary CTA on the site leads here. A broken or dead-end form would break the site's main conversion path.

**Independent Test**: Submit the Request Demo form empty, then with invalid values, then with valid values. Check the error messages, focus handling, the loading state and the success state at mobile and desktop widths.

**Acceptance Scenarios**:

1. **Given** `/request-demo/`, **When** it loads, **Then** its intro copy, "Explore the Platform" trigger, G2 rating block ("4.7 out of 5" plus 4 G2 badges), form fields and options, logo strip and testimonial carousel match inventory §3.6b.
2. **Given** a required field is empty or a work email is malformed, **When** the visitor submits, **Then** submission is blocked, each invalid field shows an inline message that assistive technology announces, and focus moves to the first invalid field.
3. **Given** all fields are valid, **When** the visitor submits, **Then** the reference loading state ("Please wait…") appears, followed by a success message. That message clearly says the submission was a demonstration and was not sent to Trackier.
4. **Given** the Request Demo form, **When** the consent checkbox is unchecked, **Then** submission is blocked with a message asking for consent.
5. **Given** the conversion page at 375 px and at 1440 px, **When** it is compared with the reference screenshot at the same size, **Then** the form layout, field styling and surrounding sections match the reference mobile and desktop layouts. The validation error state is compared against the reference error state captured in the browser research step.

---

### User Story 4 - Get a personalised pricing quote (Priority: P2)

A visitor on Pricing answers the qualifying questions, continues to the contact step, can go back without losing answers, and receives the "Request Received" confirmation. Below the form they review the feature list and FAQ, and can start a trial or book a demo.

**Why this priority**: Pricing is in scope, but it is a lead-capture flow rather than a price list. It depends on the shared form behaviour from User Story 3.

**Independent Test**: Complete the two-step quote flow, including going back and returning, plus validation failures. Check all sections in inventory §3.4.

**Acceptance Scenarios**:

1. **Given** `/pricing/`, **When** it loads, **Then** the hero, the 2-step quote form, the free-trial band, the 12 features, the 5-item FAQ and the closing CTA appear as in the reference. No prices, plan names or entitlements appear beyond what the reference publishes.
2. **Given** step 1, **When** the visitor activates "Get My Quote" without answering a required question, **Then** they stay on step 1 and see an inline message for each missing answer.
3. **Given** step 2, **When** the visitor activates "Back", **Then** step 1 shows their earlier answers unchanged.
4. **Given** valid step-2 details, **When** the visitor activates "Request Custom Quote", **Then** the "Request Received, Thanks!" state appears, with the same demonstration notice as User Story 3.
5. **Given** `/pricing/` at 375 px and at 1440 px, **When** step 1, step 2 and the success state are each compared with the reference at the same size, **Then** the layout, typography, colours and spacing match the reference, with any difference recorded and justified.

---

### User Story 5 - Learn about the company (Priority: P2)

A visitor reads the company story, leadership quotes, company numbers, culture, innovation commitment and milestone timeline, and can then view open roles.

**Why this priority**: About Us is a trust page. It matters for completeness but is not on the main conversion path.

**Independent Test**: Open `/about-us/` at each reference viewport. Check all 8 content sections in inventory §3.5, operate the culture carousel, and confirm the counters' final values.

**Acceptance Scenarios**:

1. **Given** `/about-us/`, **When** it loads, **Then** every section in inventory §3.5 is present in order. That includes the 4 leadership cards, 6 counters, 3 culture items, the 9-milestone timeline, the 5-point "Why Choose Trackier?" list and the "Join Us" CTA.
2. **Given** the "By the Numbers" section scrolls into view, **When** the counters animate, **Then** they end at the reference values (100+, 500+, 1500+, 10 Billion Clicks, 300+, 20+). With reduced motion enabled, they show those final values immediately.
3. **Given** the static milestone timeline, **When** the visitor scrolls through it, **Then** all 9 milestones from 2016 to 2025 show the reference year, title, text and icon, in the reference's alternating zigzag layout. **And Given** the "Growing Better Together" carousel, **When** the visitor uses its dots, swipes or the keyboard, **Then** each of its 3 slides can be reached.
4. **Given** `/about-us/` at 375 px and at 1440 px, **When** it is compared with the reference screenshot at the same size, **Then** the leadership cards, counter grid, timeline and the other sections match the reference layout, typography, colours and image crops, with any difference recorded and justified.

---

### Edge Cases

- **Menus at the breakpoint**: when the window is resized across the desktop/mobile navigation breakpoint while a menu is open, the menu closes cleanly. No orphaned overlay is left and the page does not stay scroll-locked.
- **Keyboard-only use**: every menu, tab, accordion, carousel, modal and form can be used with the keyboard. Focus is always visible and never trapped, except inside an open modal.
- **Reduced motion**: when `prefers-reduced-motion` is set, auto-advancing carousels, logo-strip motion, counters and entrance animations are static or advance only on request. All content stays reachable.
- **Missing third-party media**: if the demo video cannot load (offline or blocked), the area shows a fallback with a link, not a blank box, and the layout does not collapse.
- **Slow images**: images keep their reserved space, so nothing jumps while they load.
- **Repeated submission**: double-clicking submit produces one submission and one success state.
- **Long or unusual input**: very long names, international phone numbers and pasted emails with surrounding whitespace are handled without breaking the layout or validation.
- **Deep links**: loading any in-scope page directly by URL, or refreshing it, renders the full page.
- **Unknown in-site URL**: an unknown in-site URL shows a not-found page styled with the site's header and footer, with a way back home.
- **Very small and very large screens**: at widths from 320 px to 1920 px there is no horizontal scrolling and no clipped content.

## Requirements *(mandatory)*

### Functional Requirements

**Shared site shell**

- **FR-001**: Every page MUST show the same header: logo linking home; Platform (mega-menu, 3 groups); Pricing; Resources (9 links); Why Trackier (7 links); and the Free Trial and Request Demo CTAs, with the labels and order in inventory §2.
- **FR-002**: Menus MUST open and close by pointer, touch and keyboard. As measured on the reference, desktop menus open **on hover**; they MUST also open on click, focus and Enter or Space. Escape and clicking outside close an open menu.
  - Platform opens a 1320 px three-column mega-panel: Essential Suite, Built for You, and Best in Class with the bear illustration.
  - Resources and Why Trackier open about 365 px dropdowns under their trigger.
  - Every item has its reference icon, and an open trigger turns pink with its caret flipped.
  - Reference captures: `reference/states/menu-*@1440.png`.
- **FR-003**: At 1024 px and below, the header MUST switch to the reference mobile navigation (`reference/states/mobile-nav-*@375.png`):
  - the logo plus a menu toggle that turns into ✕;
  - a compact dark dropdown listing Platform, Pricing, Resources and Why Trackier;
  - each group expanding in place into the white grouped card with icons.

  The header CTAs are **not shown** at mobile width, and the reference does **not** lock page scrolling. Every desktop menu link MUST be reachable.
- **FR-004**: Every page MUST show the same footer: logo, 5 social links, the 5 link columns, the legal row and the badge row, as in inventory §2.
- **FR-005**: The floating chat button MUST appear on every page. It opens a centred modal reproducing the reference contact popup (`reference/states/chat-popup@1440.png`):
  - the intro "We'd love to hear from you! Please fill out the form and we'll get back to you as soon as possible.";
  - Full Name\*, Email\*, Phone Number (country picker, default India +91), "Type your Message";
  - a **Submit** button and a close ✕.

  It follows FR-031 to FR-034 (contract: contracts/forms.md Form C).
- **FR-006**: Typography, colours, spacing, buttons, cards and section patterns MUST be the same wherever the reference reuses them. Shared blocks (logo strip, testimonial set, FAQ accordion, CTA bands, video modal) MUST behave identically everywhere they appear.

**Links and navigation**

- **FR-010**: Every link and button MUST do something meaningful. There MUST be no empty or placeholder targets.
- **FR-011**: Links to the in-scope pages MUST go to their recreated routes. The routes MUST mirror the reference paths in inventory §1. There are seven routes: `/`, `/performance-marketing-software/`, `/affiliate-tracking-software/`, `/affiliate-marketing-platform/`, `/pricing/`, `/about-us/` and `/request-demo/`.
- **FR-012**: Links to reference pages outside the scope (other product, industry, resource and legal pages, the free trial, careers) MUST open the corresponding trackier.com page **in the same tab**, as the reference does. They are identifiable as external through an accessible name suffix that does not change the visual look. Links to third-party sites (social, YouTube, docs, academy) MUST point to the reference destinations and open in a new tab exactly where the reference does.

**Page content**

- **FR-015**: Each in-scope page MUST contain every section listed for it in the inventory, in reference order. The copy, headings and their levels, imagery, logos, testimonials, ratings and figures MUST be taken from the reference. Nothing may be invented or omitted.
- **FR-016**: Copy MUST be reproduced as published on the reference on the capture date, including its existing wording. Only text needed for recreation-specific states may be added (demo notices, validation messages, fallbacks), and it MUST match the reference's voice.
- **FR-017**: The Pricing page MUST NOT show any price, plan tier, plan comparison or feature entitlement that the reference does not publish. The reference publishes none (inventory §3.4).
- **FR-018**: The homepage H1 MUST rotate its final word between "Brands" (#FF507E), "Ad Networks" (#356AFF) and "Ad Agencies" (#27DB94) every 3000 ms, with a 500 ms ease-in-out fade and ±20 px slide (as measured). Under reduced motion it stays on "Brands". Assistive technology reads the full heading once and is not interrupted by the rotation. Heading checks (SC-001) use the text "One Platform-Multiple Solutions for Brands".
- **FR-020**: The Affiliate Marketing scope item MUST recreate **both** reference affiliate pages:
  - `/affiliate-tracking-software/` (inventory §3.3a), reached from the main menu as "Affiliate Tracking Software";
  - `/affiliate-marketing-platform/` (inventory §3.3b), reached from the footer as "Affiliate Marketing Platform".

  Both are counted as one scope item, decided by the developer on 2026-12-19. Justification: together they cover every requested affiliate topic (tracking, partner management, commissions, fraud, reporting), and both are linked from the shared header or footer.

**Interactions**

- **FR-021**: Tabs (Homepage features, Performance Marketing feature tabs) MUST switch content as in the reference, with the selected tab clearly indicated. On widths where the reference presents the content as an accordion, the accordion form MUST be used.
- **FR-022**: Accordions (FAQs and the feature accordion) MUST expand and collapse as in the reference, with the expanded state exposed to assistive technology.
- **FR-023**: Carousels (testimonials, image carousels, the About "Growing Better Together" carousel, the Affiliate Tracking slides, and the auto-advancing logo strip) MUST match the reference's controls, auto-advance behaviour and timing. They MUST pause on hover and focus, and respect reduced motion.
- **FR-024**: The About counters MUST animate to the reference values when they scroll into view, and only once.
- **FR-025**: Hover, focus and active states MUST match the reference values recorded in `reference/measurements/states.json`:
  - header Request Demo: background turns signal green and text navy;
  - header Free Trial: text and border turn signal green;
  - hero Book a Demo: text turns green;
  - industry cards: background turns white;
  - Performance image boxes: soft shadow `0 0 23px 7px rgba(0,0,0,.1)`;
  - menu triggers: pink when open.

  Elements with no recorded change MUST NOT gain new hover effects. Focus MUST always be visible, using the reference's focus style: a 2 px black outline with a 4 px white ring.
- **FR-026**: The reference's scroll-linked behaviour is limited to **entrance animations** (fadeInUp staggered 0, 150, 300 and 450 ms; zoomIn). These MUST be reproduced at no more than the reference's level of motion. The header is **static** (measured): it MUST NOT be sticky.
- **FR-027**: The "Explore the Platform" modal MUST play the reference demo video and follow standard dialog behaviour: focus is contained while open, Escape closes it, and focus returns to the trigger on close.

**Forms and conversion**

- **FR-030**: The Contact / Request Demo scope item MUST recreate `/request-demo/` (inventory §3.6b), which every "Book a Demo" and "Request Demo" CTA targets. `/contact-us/` is out of scope; its "Contact Us" links open the trackier.com page under FR-012. Decided by the developer on 2026-12-19.
- **FR-031**: Each recreated form (the Pricing quote form, the Request Demo form and the chat popup form) MUST have the reference's fields, labels or placeholders, options, required markers, default selections and button labels (inventory §3.4 and §3.6b; contracts/forms.md). The reference's reCAPTCHA widget (Request Demo) is **omitted**: it is bot detection bound to Trackier's site key and cannot be reproduced without being a placeholder. This is recorded once as an accepted deviation.
- **FR-032**: Forms MUST validate on submit and on leaving a field. Required fields, email format, phone characters and the consent checkbox are checked. Each error message is shown next to its field and announced to assistive technology.
- **FR-033**: A valid submission MUST show the reference loading state ("Please wait…") and then a success state. Where the reference success state is observable (Pricing: "Request Received, Thanks!"), it MUST be reproduced verbatim. Where it can't be observed without sending real data to Trackier (Request Demo, chat popup), the success state is a "Thank you" heading in the reference's voice (contracts/forms.md). Every success state includes the demonstration notice, making clear that nothing was sent to Trackier.
- **FR-034**: Form data MUST NOT be sent to Trackier or any other third party, and MUST NOT be stored beyond the page session.
- **FR-035**: The Pricing quote form MUST keep answers when moving between step 1 and step 2. Step 2 MUST NOT be reachable until step 1 is valid.

**Responsiveness, accessibility, quality**

- **FR-040**: Every page MUST reproduce the reference layout at 375, 768, 1280 and 1440 px, and reflow without horizontal scrolling at any width from 320 to 1920 px.
- **FR-041**: Pages MUST meet WCAG 2.1 AA where this does not visibly change the reference: semantic headings in reference order, landmarks, alternative text, keyboard operation, visible focus and reduced-motion support. Any visible conflict (for example reference contrast) MUST be recorded for a developer decision rather than silently changed.
- **FR-042**: All images MUST load with no broken references, and space for media MUST be reserved so the layout does not shift.
- **FR-043**: The site MUST show a minimal, unobtrusive footer note saying it is an unofficial recreation not affiliated with Trackier. It MUST ask search engines not to index it.
- **FR-044**: Text MUST use a single freely licensed typeface, chosen because its proportions closely match the reference typeface (Gilroy), in the four reference weights 400, 500, 600 and 700. Font sizes, weights, line heights and letter-spacing MUST be the reference's measured values. Gilroy's files MUST NOT be copied from the reference or redistributed. The substitution MUST be recorded once in the design review as an accepted deviation; it does not need re-justifying in each screenshot comparison.
- **FR-045**: Every image used on in-scope pages MUST be a copy of the reference's public asset, downloaded once and served by the recreation itself. No image may load from trackier.com at runtime.
  - Each copy MUST be delivered in an optimised modern format, at sizes suited to each breakpoint, with no visible loss of quality compared with the reference.
  - A record MUST list each asset's original URL, where it is used, and the capture date.
  - The demo video is the only exception: it stays embedded from its original public host.

### Visual Reference

- **Source pages**:
  - https://trackier.com/
  - https://trackier.com/performance-marketing-software/
  - https://trackier.com/affiliate-tracking-software/
  - https://trackier.com/affiliate-marketing-platform/
  - https://trackier.com/pricing/
  - https://trackier.com/about-us/
  - https://trackier.com/request-demo/
- **Breakpoints to match**: 375, 768, 1280 and 1440 px wide. Each page is also checked for overflow at 320 and 1920 px.
- **States and interactions to capture and match**:
  - the Platform mega-menu and the Resources and Why Trackier dropdowns, including how they open and what they look like when open
  - the mobile menu, open and closed
  - the static header (measured, not sticky) in both themes
  - hover and focus states of buttons, links, cards and menu items
  - the Homepage feature tabs and their accordion form
  - the Performance Marketing nested tabs
  - FAQ accordions
  - testimonial, image and culture carousels, the Affiliate Tracking slides, and the logo strip
  - About counters
  - the video modal
  - the chat popup
  - form validation, loading, success and error states (Request Demo, and the Pricing steps)
- **Motion**: logo-strip movement, carousel autoplay and timing, counter animation, entrance effects and menu transitions, each measured from the reference. Under `prefers-reduced-motion`, every one of them is static or advances only on user request.
- **Assets**:
  - the reference's public images (logos, illustrations, dashboard screenshots, testimonial photos, award badges, footer badges), as listed in the page dumps
  - the public demo video (Vimeo 1163162254)
  - typography: the reference uses Gilroy (commercial; weights 400, 500, 600 and 700). The recreation uses a freely licensed typeface with closely matching proportions instead (FR-044).
  - Every asset is used only for this non-commercial recreation (see Assumptions).
- **Fidelity acceptance criteria**: at each listed breakpoint, a screenshot of each recreated page is compared side by side with a reference screenshot taken at the same viewport size. These must match:
  - section order and count
  - heading text and level
  - type size, weight, line height and letter-spacing (the typeface family is the accepted substitute from FR-044)
  - colours
  - alignment and spacing
  - image crops
  - section heights, within 5% of the reference or with a recorded justification

  All differences are recorded and justified in the feature's design review.
- **Quality floor**:
  - WCAG 2.1 AA (subject to FR-041), and fully keyboard operable.
  - Core Web Vitals targets: as defined in SC-007 (the single authority for the performance profile and thresholds).

### Key Entities

- **Page**: an in-scope route. It has a reference URL, title, ordered sections and breakpoint screenshots.
- **Section**: a block of a page. It has a heading (with level), copy, media, CTAs, an interaction type (static, tabs, accordion, carousel, counter, form, modal) and its reference order.
- **Navigation item**: a label, a target (internal route, external trackier.com page or third-party site), a group (mega-menu group, dropdown, footer column) and an order.
- **Shared content item**: a customer logo, testimonial (quote, person, role, company, photo, rating), FAQ item (question, answer, links), rating badge or award badge. Each is defined once and reused across pages.
- **Form**: fields (label or placeholder, type, required, options), steps, validation messages, and loading, success and error states. Submissions exist only for the page session.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the sections listed in the page inventory for the seven in-scope pages (six scope items) are present, in reference order, with reference headings. This is checked section by section against the inventory, with the homepage H1 checked as in FR-018.
- **SC-002**: For every in-scope page at 375, 768, 1280 and 1440 px, a side-by-side comparison with the reference is recorded. Each listed difference either is resolved or carries a recorded justification, and no section height differs by more than 5% without one.
- **SC-003**: A crawl of all seven pages finds 0 broken internal links, 0 broken images and 0 placeholder link targets.
- **SC-004**: 100% of interactive components (menus, tabs, accordions, carousels, modal, forms) can be operated by mouse, touch and keyboard alone. This is confirmed in a manual pass at mobile and desktop widths, in every browser listed in SC-010.
- **SC-005**: For every form, 100% of required-field and format errors are caught before the success state. A valid submission reaches the success state in under 3 seconds.
- **SC-006**: An automated accessibility audit of each page reports 0 critical or serious violations, apart from recorded reference-fidelity conflicts.
- **SC-007**: Every in-scope route, measured with Lighthouse against the production build, meets:
  - Largest Contentful Paint ≤ 2.5 s, using the Lighthouse desktop preset on desktop and Lighthouse's default mobile throttling (simulated slow 4G, 4× CPU slowdown) on mobile;
  - Cumulative Layout Shift ≤ 0.1;
  - Total Blocking Time ≤ 200 ms, the lab measure of the requirement to respond to input within 200 ms.

  The constitution's Performance, Accessibility and Best Practices scores of 90 or more (desktop) are targets. Any shortfall is explained in `design-review.md`.
- **SC-008**: 0 horizontal-scroll or clipped-content defects at any width from 320 to 1920 px.
- **SC-009**: The developer reviews unlabelled, shuffled pairs of homepage screenshots (reference and recreation) at 1440 px and 375 px, then names every difference seen. The criterion passes when every named difference is either fixed or one of the accepted deviations: the recreation notice, the substitute typeface, reCAPTCHA omitted, carousels paused at capture time, or recorded accessibility conflicts. The result is recorded in `design-review.md`.
- **SC-010**: Every page passes its functional and responsive checks (navigation, interactive components, forms, no overflow) in the latest stable versions of these browsers:
  - desktop: Chrome, Safari, Firefox and Edge;
  - mobile: Safari on iPhone and Chrome on Android.

  Reference screenshot comparisons (SC-002) are made in desktop Chrome at the listed viewport sizes.

## Assumptions

- **Content snapshot**: content is reproduced from the reference as captured on 2026-12-19 (page dumps). Later changes to trackier.com are not tracked unless the spec is amended.
- **Browser-based research**: completed with headless Chrome over the DevTools protocol on 2026-12-19 and 2026-12-20 (`research/tools/`). It captured computed styles, all 28 page-by-width screenshots and measurements, hover and focus rules, the open menus, the mobile menu and the chat popup (`reference/`). No reference form was ever submitted.
- **Assets**: public reference images (logos, illustrations, screenshots, testimonial photos) are copied and served by the recreation (FR-045), for a non-commercial recreation that states it is unofficial (FR-043). A sample check on 2026-12-19 confirmed they download without restriction. The video embed loads from their original providers.
- **No backend**: no backend is needed. Forms are client-side demonstrations (FR-033, FR-034). A later plan may add one only with a stated need.
- **Scope decision (2026-12-19)**: there are six scope items covering seven pages. "Affiliate Marketing" covers both reference affiliate pages (FR-020). "Contact / Request Demo" is covered by `/request-demo/` alone (FR-030).
- **Out-of-scope pages**: `/contact-us/`, industry pages, other platform pages, resources, careers, the free trial and legal pages are not recreated. Links to them go to trackier.com (FR-012).
- **Language**: English only, matching the reference.
- **Testimonial count**: the 16-quote testimonial set and the 6-quote subset are reproduced as found. The homepage logo strip (about 90 logos) is reproduced in full.

## Dependencies

- Public availability of trackier.com and its assets during research and verification.
- Google Chrome and Node for the reference and recreation capture scripts (`research/tools/`, `scripts/`).
- Constitution Principle IX: its "six pages" is read here as six scope items. The developer approved covering seven pages on 2026-12-19, as the principle requires for a scope change.
