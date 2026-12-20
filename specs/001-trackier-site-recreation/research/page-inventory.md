# Page Inventory: Trackier reference site

**Captured**: 2026-12-19, from the public HTML of https://trackier.com/ (server-rendered WordPress/Elementor).
**Method**: page HTML fetched and parsed for navigation, headings, copy, CTAs, forms, media and widget types. The full text of each page is in [`page-dumps/`](page-dumps/).
**Browser capture**: done after this inventory was first written (headless Chrome, 2026-12-19 and 2026-12-20). The items marked **[BROWSER]** below are resolved in [design-research.md §1](../design-research.md) and `reference/`. Originally pending:
hover and motion, sticky behaviour, the mobile menu, and script-injected content. These are marked **[BROWSER]** below and are captured by the `design-gate-plan` step before planning.

## 1. Verified URLs and navigation labels

| Requested page | Reference URL | Label in the site navigation | Page `<title>` |
|---|---|---|---|
| Homepage | `/` | logo | Partner Marketing Platform for Performance-Driven Growth |
| Performance Marketing | `/performance-marketing-software/` | Platform › Best in Class › "Performance Marketing Software" | Best Performance Marketing Software for Marketers \| Trackier |
| Affiliate Marketing, candidate A | `/affiliate-tracking-software/` | Platform › Best in Class › "Affiliate Tracking Software" | Affiliate Tracking Software with Real-Time Insights \| Trackier |
| Affiliate Marketing, candidate B | `/affiliate-marketing-platform/` | footer only: Quick Links › "Affiliate Marketing Platform" | Affiliate Marketing Platform - Trackier |
| Pricing | `/pricing/` | top level "Pricing" | Trackier Pricing \| Flexible & Cost-Effective Business Plans |
| About Us | `/about-us/` | Why Trackier › "Who We Are"; footer "Who We Are" | About Trackier \| Our Story, Commitment, Journey & Innovation |
| Contact | `/contact-us/` | Why Trackier › "Contact Us" | Contact Trackier \| Customer Success Team |
| Request Demo | `/request-demo/` | Why Trackier › "Request Demo"; the target of every "Book a Demo" and "Request Demo" CTA | Request Demo \| Experience Trackier Partner Platform |

**Scope decision (developer, 2026-12-19)**: both affiliate pages are in scope (FR-020). Request Demo is in scope and Contact Us is out of scope (FR-030). §3.6a is kept for reference only.

## 2. Shared elements

### Header (all pages)
- Logo linking to `/`.
- Top level: **Platform** (mega-menu) · **Pricing** (link) · **Resources** (dropdown) · **Why Trackier** (dropdown).
- **Platform mega-menu**, in three groups:
  - *Essential Suite*: Marketing Analytics, Automated Invoicing, Campaign Management, Marketing Automation, Fraud Prevention.
  - *Built for You*: E-Commerce, Banking, Fintech, Travel, Media & Networks, SaaS.
  - *Best in Class*: Performance Marketing Software, Affiliate Tracking Software, Partner Ecosystem.
- **Resources**: Glossary, Blogs, Case Studies, E-Books and Guides, Industry Reports, Checklist, Product Updates, Whitepaper, Watchroom (YouTube).
- **Why Trackier**: Who We Are, Careers, Newsroom, Contact Us, Compare Us, Security and Compliance, Social Impact.
- Header CTAs: **Free Trial** (`/free-trial`) and **Request Demo** (`/request-demo`).
- Menu panels have open/close toggles ("Open Platform" / "Close Platform").
- No login link in the header.
- **Captured 2026-12-20** (`reference/states/`):
  - Platform opens a white, rounded, 1320 px three-column mega-panel with icon tiles. Best in Class sits on a pale-grey column with the bear mascot and arrow links.
  - Resources and Why Trackier open about 365 px dropdowns with icons.
  - An open trigger turns pink with its caret flipped.
  - Mobile (≤1024 px): logo plus a toggle that becomes ✕, and a compact dark dropdown of the 4 top-level items. Each group expands into the white card. **Header CTAs are hidden** at mobile width, and there is **no scroll lock**.
- **[BROWSER]** Whether menus open on hover or click on desktop, open/close animation, sticky or scroll behaviour, the mobile hamburger and accordion menu, and the breakpoint where it switches.

### Footer (all pages)
- Logo, plus social links: LinkedIn, Facebook, Instagram, YouTube, X.
- Five link columns:
  - **Platform** (5 links)
  - **Solutions**: SaaS, Travel, Banking, E-Commerce, Fintech, Media and Networks
  - **Why Trackier** (8 links, including Awards and Recognition)
  - **Resources** (8 links, including Knowledge Base and two API docs)
  - **Quick Links** (8 links, including Affiliate Marketing Platform)
- Legal row: "©2025 CloudStuff Technology Pvt Ltd.", Billing Policy, Terms of Service, Privacy Policy.
- A row of four badge or certification images.
- **Floating 💬 button** (`#trackier-contact-form`) on every page. It opens a centred modal containing a HubSpot form (cross-origin iframe):
  - intro: "We'd love to hear from you! Please fill out the form and we'll get back to you as soon as possible."
  - fields: Full Name\*, Email\*, Phone Number (country picker, default India +91), "Type your Message"
  - a navy **Submit** button and a close ✕ (`reference/states/chat-popup@1440.png`).

### Shared modal
- **"Explore the Platform"** opens a modal containing the public interactive product-demo video (Vimeo 1163162254). It is used on the Homepage and Request Demo.

### Shared content blocks
- **Customer logo strip**: about 90 logos on Home, also used on Performance Marketing, Request Demo and the affiliate page. **[BROWSER]** whether it auto-scrolls.
- **Testimonials**: one set of quotes reused in different layouts. There are 16 on Home and Request Demo, and 6 on Performance Marketing (with photo, name, role, company and a 5-star rating graphic).
- **FAQ accordion**: on Home, the affiliate pages and Pricing.

## 3. Pages

### 3.1 Homepage `/`
Sections, in order:
1. Hero
   - Eyebrow: "Partner Marketing Platform"
   - H1: "One Platform-Multiple Solutions for Brands"
   - Supporting paragraph
   - CTAs: **Book a Demo** (→ `/request-demo/`) and **Explore the Platform** (video modal)
   - Product visual
2. Customer logo strip (about 90 logos).
3. Industries
   - H2: "Endless Opportunities to Scale, Manage & Optimize Your Performance Marketing"
   - 6 cards (E-Commerce, Fintech, Banking, Travel, Media & Network, SaaS), each with a description and "Learn More".
4. Features
   - H2: "Elevate Partnerships, Amplify Performance"
   - **Tabbed on desktop**, with 5 tabs: Campaign Management, Marketing Analytics, Automated Payout, Easy Automation, Fraud Detection.
   - Each tab has a paragraph, 3 sub-features (H3) and an illustration.
   - The same content appears a second time as an **accordion**, probably the mobile version. **[BROWSER]** confirm.
5. AI assistant
   - H2: "Now Inside Your AI Assistant"
   - Copy about Claude, ChatGPT and Gemini
   - CTA: "Discover Trackier MCP" (→ `/trackier-mcp/`)
6. Accolades
   - H2: "Accolades & Appreciations"
   - Ratings: G2 4.7/5, Capterra 4.3/5, TrustRadius 8/10
   - 4 award badges
   - Testimonial carousel (16 quotes)
7. Final CTA
   - H2: "Curious to See How Trackier Performs?"
   - 4 visuals and **Book a Demo**
8. FAQ
   - H2: "Frequently Asked, Clearly Answered"
   - 5-item accordion
9. Footer.

### 3.2 Performance Marketing `/performance-marketing-software/`
1. Hero
   - Eyebrow: "Performance Marketing Software"
   - H1: "From Ideas to Outcomes, Performance Marketing That Scales"
   - Two paragraphs
   - CTAs: **Request Demo** and **Free Trial**
   - Illustration
2. Customer logo strip.
3. Value strip
   - H2: "Faster Time-to-Launch | Full-Funnel Visibility | Built-In Automation"
4. Tabbed section
   - H2: "Accelerate growth with a performance marketing platform…"
   - **Nested tabs** (5): Nurture the Relationship With Your Partners; Fire up the grid with automations; Become data powered; Protect your interests with Fraud Shields; Improve your Customer Retention rate
   - Each tab has a dashboard screenshot
5. Testimonials
   - Label "SUCCESS STORIES" (→ `/case-studies/`)
   - H2: "See How Leading Brands Drive Growth"
   - Testimonial carousel (6)
6. Features grid
   - H2: "All-in-One Performance Marketing Platform"
   - 6 image boxes: Robust API & Integrations; Multi Touch Attribution (animated GIF); Coupon Code Engine; Smart Link Routing; Multi-Currency Payouts; Pixel & Postback Management
7. Solution rows (4), each H3 with an illustration:
   - Automate solutions and have a transparent process
   - Reach your audience
   - Protect yourself against fraud and fraudsters
   - Pay for marketing that works
8. Integrations
   - H2: "Work With Tools You Know and Trust for Smarter Performance Marketing Automation"
   - Integrations visual
9. Final CTA
   - H2: "Tap Every User Attribution in Real Time with Trackier"
   - CTA: "Request Your Demo Now"
   - Image carousel (8)
10. Footer.

### 3.3a Affiliate Tracking Software `/affiliate-tracking-software/` (candidate A, linked from the main menu)
1. Hero
   - H1: "Affiliate Tracking Software for Full-Funnel Attribution"
   - CTAs: **Request Demo** and **Free Trial**
2. H2: "Your Affiliate Tracking Tool for Smarter, Click-Level Attribution", with 5 H3 blocks:
   - Flexible Affiliate Link Software & Tracking Methods
   - Cross-Device Tracking
   - Go Beyond Cookie-Based Tracking
   - Seamless Deep Linking from Web to App
   - Built-In Privacy Compliance
3. Partner management
   - H2: "Smarter Partner Management for Scalable Growth"
   - 4 image-box items, a **slides** widget
4. Customers
   - H2: "Fast growing companies using Trackier"
   - H2: "TRUSTED BY 1500+ HAPPY CUSTOMERS ACROSS 20+ COUNTRIES"
   - CTA: "Read case studies"
   - Logos
5. CTA band
   - H2: "Combine your mobile and web attribution in one Dashboard."
   - CTA: "Get the quotation"
6. FAQ
   - H2: "Frequently Asked Questions"
   - 6-item accordion
7. Footer.

### 3.3b Affiliate Marketing Platform `/affiliate-marketing-platform/` (candidate B, footer only)
1. Hero
   - H1: "All-in-one Affiliate Marketing Platform for Partnerships"
   - CTAs: **Request Demo** and **Free Trial**
2. Intro
   - H2: "Affiliate Marketing Platform Software for Tracking and Managing Affiliates"
3. Use cases
   - H2: "Built for Every Affiliate Use Case"
   - 6 use-case cards: e-Commerce; Agencies, Networks & Media Buyers; SaaS; Mobile Apps & D2C; Influencer & Content-led; Banks & Financial Services
   - CTA card "Ready to Scale Your Affiliate Program?" with **Book A Demo**
4. Key features
   - H2: "Key Features of the Affiliate Marketing Platform"
   - Feature blocks: Affiliate Tracking Without Blind Spots; Flexible Attribution Logic; Smart Commission Automation; Real-Time Reporting Dashboard; Fraud Detection and Traffic Quality Checks
   - Whitepaper promo: "Explore the Whitepaper"
5. Audience
   - H2: "Built for Marketing and Partnership Teams"
6. FAQ
   - H2: "Frequently Asked, Clearly Answered"
   - 4-item accordion
7. Footer.

### 3.4 Pricing `/pricing/`
**There are no published prices, plan tiers or plan comparison table.** The pricing experience is a personalised quote request.

1. Hero
   - H1: "Your Goals. Your Growth. Your Prices."
   - Subheading: "Get Your Personalized Price Estimate"
2. **Two-step quote form**
   - Step 1:
     - "Do you already run/manage a partner program?*" (Yes/No)
     - "What's your primary goal with Trackier?*" (multi-select, 6 options: Improve Attribution Accuracy & Reporting; Increase Conversions/ROAS; Launch Or Scale An Affiliate Program; Automate Campaign Tracking; Expand Partner Base Or Traffic Sources; Reduce CPA/CAC)
     - "How do you manage campaigns and partners?" (free text, placeholder "Enter your current solution")
     - "How did you hear about Trackier?" (select, 6 options)
     - Button: **Get My Quote**
   - Step 2:
     - First Name*, Last Name*, Company Name*, Phone (with a country-code control **[BROWSER]**), Business Email*, Role
     - Buttons: **Back** and **Request Custom Quote**
   - Loading state "Please wait…" and the note "One of our specialists will review your details…"
   - Success state: ✔ "Request Received, Thanks!" plus two lines of copy.
3. Free trial band
   - H2: "Track the First 10,000 Conversions for Free"
   - CTA: **30 Days Free Trial**
4. Features
   - H2: "Turn Clicks Into Conversions With These Powerful Features"
   - 12 icon boxes (Improved Conversions & Smarter Tracking … White-Label & Custom Branding)
5. FAQ
   - H2: "Frequently Asked, Clearly Answered"
   - 5-item accordion. It mentions "Agency and Enterprise plans" but gives no details of them.
6. Closing CTA
   - H2: "Still Comparing? We'll Help You Decide"
   - CTA: **Book a Demo**
7. Footer.

### 3.5 About Us `/about-us/`
1. Hero
   - H1: "Shaping the Future of Partner Marketing"
   - Intro paragraph
2. Story and leadership
   - H2: "Our Story"
   - H3: "Bridging the Gap Between Marketers and Customers"
   - 4 leadership quote cards with photos: Faizan Ayubi (Co-Founder & CEO), Udit Verma (Co-Founder & CMO), Mukul Kaushik (CRO), Abhay Chauhan (CTO)
3. Numbers
   - H2: "Trackier By the Numbers"
   - **6 animated counters**: Employees 100+, Partners 500+, Customers 1500+, Processed Daily 10 Billion Clicks, API Integrations 300+, Countries 20+
4. Culture
   - H2: "Growing Better Together"
   - **Carousel** with dot navigation and 3 slides: Careers at Trackier; Social Responsibility; Leadership Summit
5. Innovation
   - H2: "Our Commitment to Innovation"
   - Two paragraphs
6. Timeline
   - H2: "Our Journey: Key Milestones"
   - **Static vertical zigzag timeline** (confirmed by browser capture) with 9 milestones: 2016, 2017, 2018, 2019, 2020-21, 2022, 2023, 2024 and 2025
7. Why choose
   - H2: "Why Choose Trackier?"
   - 5-point list
8. Careers CTA
   - H3: "Join Us"
   - CTA: **View Open Roles** (→ `/career`)
9. Footer.

About Us has no awards section. Awards appear on the Homepage under "Accolades & Appreciations", and on a separate out-of-scope page, `/awards-and-recognition`.

### 3.6a Contact Us `/contact-us/`
1. Contact section
   - Eyebrow: "Contact Us"
   - H1: "We will get back to you."
   - Intro copy
   - Phone: 08062180910
   - Email: Support@trackier.com
   - **Form**: Name*, Work Email*, Message (optional); button **SUBMIT**; loading state "Please wait…"
2. Social
   - H2: "Join the Conversation"
   - 5 social links
3. Office addresses (3)
   - Registered Address, New Delhi
   - Branch Address, Noida
   - USA Address, Dover DE
4. Embedded Google Map (Noida office).
5. Footer.

### 3.6b Request Demo `/request-demo/`
1. Intro and form
   - Eyebrow: "Book A Demo"
   - H1: "Embrace new opportunities and scale easily with the Best Performance Marketing Software."
   - 3 benefit lines, then "Start now for free."
   - CTA: **Explore the Platform** (video modal)
   - **G2 rating block** (found in the 2026-12-20 screenshot review): G2 logo, 5 stars, "4.7 out of 5", and 4 G2 badges (Easiest Setup, Best Est. ROI, Fastest Implementation, High Performer, all Winter 2024)
   - **Form**:
     - First Name*, Last Name*, Company Website*, Work Email*, Company Name*, Phone (country code **[BROWSER]**)
     - "Where did you hear About us?" (select, 6 options)
     - Account type, radio: "Trackier For Brands" / "Trackier For Ad Agencies / Network" (the reference pre-selects the **Network** option)
     - Google reCAPTCHA (**omitted** in the recreation; spec FR-031)
     - Consent checkbox linking to the Privacy Policy
     - Button: **SUBMIT**; loading state "Please wait…"
2. Logo strip.
3. Testimonials
   - H2s: "Testimonials" and "What Our Clients Have to Say"
   - Testimonial carousel (16)
4. Footer.

## 4. Assets
- Images are hosted under `https://trackier.com/wp-content/uploads/` as AVIF, WebP, PNG, SVG and one GIF.
- Every image URL is listed in the page dumps (`[IMG:…]`).
- Videos: Vimeo 1163162254, the public interactive demo.
- Map: a Google Maps embed of the Noida office.
- Fonts: **Gilroy** (commercial), weights 400, 500, 600 and 700, self-hosted by the reference as TTF files. Per the 2026-12-19 clarification, the recreation uses a freely licensed typeface with closely matching proportions instead, and does not copy Gilroy.

## 5. Behaviour needing live-browser capture [BROWSER]

**Resolved 2026-12-19 and 2026-12-20** by headless-Chrome capture; see [design-research.md §1](../design-research.md). Nothing remains open.

- Computed typography, colours, spacing, radii and shadows.
- Section backgrounds and transitions between sections.
- How the layout reflows at 375, 768, 1280 and 1440 px.
- Header: sticky behaviour, the mobile menu, and how menus open (hover or click).
- Hover states on buttons, cards and links.
- Animations:
  - logo strip motion
  - counter animation
  - entrance effects
  - carousel autoplay and timing
- Tab and accordion behaviour at each breakpoint.
- Content of the 💬 popup.
- Phone field country picker.
- Form validation messages, and the error state after a failed submit.
