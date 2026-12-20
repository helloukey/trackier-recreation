---
name: Trackier Website Recreation
description: Measured design system of trackier.com (captured 2026-12-19), recreated faithfully. Typeface substituted per spec FR-044.
colors:
  midnight-navy: "#050A2C"
  hero-navy: "#040828"
  deep-ink: "#03061F"
  heading-ink: "#3B3958"
  footer-ink: "#232345"
  graphite-button: "#363953"
  royal-ink: "#071E57"
  signal-green: "#27DB94"
  mint-wash: "#27DB941A"
  forest-green: "#1B755B"
  brand-pink: "#FF507E"
  electric-blue: "#356AFF"
  ice-blue: "#E5F2FF"
  frost-blue: "#C6E2FF"
  sunflower: "#FFD43F"
  slate: "#636363"
  quote-gray: "#414141"
  hairline: "#E5E6EB"
  pill-border: "#D6D6D6"
  footer-gray: "#424242"
  divider: "#D4D4D4"
  social-lilac: "#C6C1D2"
  menu-heading: "#1E3456"
  menu-panel-alt: "#F7F7FB"
  logo-navy: "#0B162C"
  menu-arrow: "#170F49"
  faq-bg: "#ECF5FF"
  faq-icon: "#007CFF"
  inline-link: "#CC3366"
  card-border: "#E0E0E0"
  desc-gray: "#474747"
  pricing-card: "#F3FAF9"
  white: "#FFFFFF"
  black: "#000000"
typography:
  hero-display:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "68px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0em"
  page-display:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "62px"
    fontWeight: 700
    lineHeight: 1
  showcase-headline:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "60px"
    fontWeight: 700
    lineHeight: 1
  split-headline:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "42px"
    fontWeight: 400
    lineHeight: 1
  section-headline:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1
  section-headline-soft:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1
  title-lg:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1
  card-title:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.2
  item-title:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.2
  body-lg:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.5
  body-sm:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.6
  nav:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
  button:
    fontFamily: "Figtree, Figtree Fallback, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
rounded:
  hairline: "3px"
  button: "5px"
  pill: "8px"
  tag: "10px"
  tile-lg: "15px"
  panel: "22px"
  round: "50%"
spacing:
  gutter-mobile: "10px"
  gutter: "20px"
  section-y: "70px"
  section-y-mobile: "50px"
  container: "1320px"
  container-narrow: "1050px"
components:
  button-primary-dark:
    backgroundColor: "{colors.midnight-navy}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "10px 20px"
    height: "42px"
  button-cta-green:
    backgroundColor: "{colors.signal-green}"
    textColor: "{colors.midnight-navy}"
    typography: "{typography.button}"
    rounded: "{rounded.hairline}"
    padding: "10px 15px 10px 12px"
    height: "42px"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    padding: "10px"
    height: "42px"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.black}"
    rounded: "{rounded.button}"
    padding: "10px"
    height: "42px"
  button-header-demo:
    backgroundColor: "{colors.footer-ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    padding: "12px"
    height: "42px"
  button-pink:
    backgroundColor: "{colors.brand-pink}"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    padding: "10px 15px"
  link-learn-more:
    backgroundColor: "transparent"
    textColor: "{colors.forest-green}"
    rounded: "{rounded.hairline}"
    padding: "6px 5px 6px 9px"
    height: "36px"
  eyebrow-tag:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    padding: "10px"
    height: "40px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.button}"
    padding: "13px"
    height: "52px"
  chat-fab:
    backgroundColor: "{colors.deep-ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.round}"
    size: "64px"
---

# Design System: Trackier Website Recreation

<!-- Recorded from the live reference (trackier.com) on 2026-12-19 using headless-Chrome computed styles and screenshots:
     specs/001-trackier-site-recreation/reference/{measurements/computed.json,screenshots/}.
     This is a PRESERVE document: it describes Trackier's existing identity and must not be "improved".
     Qualitative names below were derived from the reference rather than invented; refine wording freely, never values. -->

## Overview

**Creative North Star: "The Night-Shift Control Room"**

Trackier presents itself as a dependable, data-literate operations partner with a friendly side. Each page opens on a deep midnight-navy hero lit by one bright accent: signal green, brand pink or electric blue. The pages below are clean white, broken up by soft tinted panels: mint for industries, ice blue for features, and pale yellow or pink for closing CTAs. Illustrated mascots (a fox, a rhino, a hedgehog and a penguin) and lush foliage keep the tone warm. Real product dashboards carry the substance.

The layout is direct, not editorial. Headings are centred, content sits in a 1320 px container, and sections alternate between full-bleed tinted bands and inset rounded panels. Motion is modest: elements fade up into place, and carousels auto-advance.

**Key Characteristics:**
- A navy hero with one coloured accent word. On the homepage that word rotates between Brands (pink), Ad Networks (blue) and Ad Agencies (green).
- A white body with tinted panels: mint, ice blue, pale yellow or pink.
- Mascot illustrations sitting on foliage and grass edges at section transitions.
- Small-radius, mostly rectangular buttons (3–5 px). The only round element is the chat button.
- One geometric sans throughout, in weights 400 to 700.

## Colors

The palette is midnight navy plus three bright accents: signal green, brand pink and electric blue. They appear on large white and pastel-tinted fields.

### Primary
- **Midnight Navy** (#050A2C): the brand dark. Used for heading text, dark buttons and the dark text on green CTAs. The hero background is the near-identical **Hero Navy** (#040828), and the chat button is **Deep Ink** (#03061F).
- **Signal Green** (#27DB94): the main action accent. Fills the green CTAs (with navy text), outlines the eyebrow tags, and colours the "Your Prices." accent and the "Ad Agencies" word.

### Secondary
- **Brand Pink** (#FF507E): used for inline links in body copy, the "Brands" hero word, the "View Open Roles" button, and the second line of "With These Powerful Features".
- **Electric Blue** (#356AFF): used for the "Ad Networks" hero word, the Free Trial button on light pages, and blue links on the FAQ.

### Tertiary
- **Forest Green** (#1B755B): industry card titles and "Learn More" text.
- **Sunflower** (#FFD43F): leadership names on About Us, and the "Partner Marketing" highlight.

### Neutral
- **Heading Ink** (#3B3958): most section headings.
- **Footer Ink** (#232345): footer column headings and the header Request Demo button.
- **Royal Ink** (#071E57): headings on the Performance Marketing page.
- **Ice Blue** (#E5F2FF) and **Frost Blue** (#C6E2FF): the feature panel background and the light H1 on navy.
- **Mint Wash** (#27DB94 at 10%): the industries section and feature-card backgrounds.
- **Slate** (#636363) and **Quote Gray** (#414141): muted copy and testimonial text.
- **Hairline** (#E5E6EB) and **Pill Border** (#D6D6D6): input borders and outlined pills.
- **Footer Gray** (#424242): footer link and copyright text. **Divider** (#D4D4D4): the footer's 1px rules and legal separators. **Social Lilac** (#C6C1D2): footer social squares.
- **Menu Heading** (#1E3456): mega-menu group headings and dropdown labels. **Menu Panel Alt** (#F7F7FB): the Best in Class column. **Menu Arrow** (#170F49): the Best in Class arrows.
- **Logo Navy** (#0B162C): the logo wordmark on light headers. Its "A" accent is Electric Blue, and on navy headers the whole logo is white.

### Named Rules
**The One Accent per Hero Rule.** A navy hero carries exactly one accent colour at a time. Never stack the green, pink and blue together.

**The Tint, Don't Shade Rule.** Separate sections with pastel tints of the brand accents, never with grey bands or drop shadows.

## Typography

**Display, Body and Label font:** Figtree (SIL OFL), then "Figtree Fallback" (local Arial with measured size-adjust 102.54%, ascent 92.65% and descent 24.38%, so the font swap causes no layout shift), then system-ui and sans-serif. It replaces the reference's commercial **Gilroy** (spec FR-044). In headless-Chrome tests, Figtree's text widths came within 0.8% of Gilroy's on average, and its x-height and cap height matched to within 0.1%. The substitution is recorded once as an accepted deviation.

### Hierarchy
- **Hero Display** (700, 68px, line-height 1.1): the homepage H1. It drops to 38px at mobile width.
- **Page Display** (700, 62px, line-height 1–1.1): H1 on the inner pages. It drops to **36px** at mobile width on Performance, Pricing and About. Affiliate Tracking (32px) and Affiliate Platform (38px) differ, and those values are set per page from `computed.json`. Request Demo's H1 is a separate 42px/700 heading, 28px on mobile.
- **Showcase Headline** (700, 60px, line-height 1): "Accolades & Appreciations". It drops to 45px at mobile width.
- **Split Headline** (400 then 700, 42px, line-height 1): two-weight headings such as "Curious to See / How Trackier Performs?" and "Now Inside Your **AI Assistant**". The first part is light and the second is bold.
- **Section Headline** (700, 36px, line-height 1): most H2s. It drops to 30px at mobile width.
- **Section Headline Soft** (600, 34px): About Us H2s and the Pricing trial band.
- **Title Large / Title** (700, 28px and 26px): Pricing feature titles and FAQ questions.
- **Card Title** (700, 20px): industry card names, in forest green.
- **Item Title** (600, 18px): feature sub-items. It drops to 15px at mobile width.
- **Body Large** (500, 20px, line-height 30px): hero and lead paragraphs. It drops to 16px at mobile width.
- **Body** (500, 18px, line-height 27px): card copy.
- **Body Small** (500, 15px, line-height 25px): mobile item copy.
- **Nav** (500, 20px): header menu titles.
- **Button** (600, 18px): every button. It drops to 16px at mobile width.

Text alignment is often **justified** in feature descriptions and card copy (see the homepage industry cards). Reproduce this where the reference uses it.

## Layout

- **Container:** boxed at 1320px. The FAQ block narrows to 1050px.
- **Gutters:** 10–20px at mobile width.
- **Breakpoints:**
  - mobile at 767px and below;
  - tablet at 1024px and below. The header switches to the mobile menu here.
  - Desktop sizes apply above 1024px.
- **Section rhythm:** full-bleed tinted bands (navy hero, mint industries) alternate with white sections. Some content sits in inset rounded panels within the container (the ice-blue feature panel, the navy Accolades card, the mint "Curious to See" card, the pale-yellow "Still Comparing" card). Measured vertical padding is about 70px on desktop and 50px on mobile where a section is padded, but many sections are spaced by their inner content, so measure each one from `computed.json`.
- **Grids:**
  - industry cards: 3 columns on desktop, 1 column on mobile;
  - Pricing features: 2 columns;
  - About counters: 3 columns × 2 rows;
  - footer: 5 columns on desktop, stacked on mobile.
- **Header:** 83px tall on desktop and 64px on mobile. It is **static, not sticky**.

## Elevation & Depth

The design is mostly flat, built from tonal layers: tinted panels and navy cards on white. Depth comes from colour and illustration, not shadows. No resting shadows were observed on buttons, cards or panels. The one measured shadow is the **hover lift on Performance image boxes** (`0 0 23px 7px rgba(0,0,0,.1)`, recorded in `states.json`), and it appears only on hover.

## Shapes

- Corner radii are small and practical:
  - 3px: green CTAs and "Learn More";
  - 5px: most buttons and inputs;
  - 8px: the "Discover Trackier MCP" pill;
  - 10px: outlined tags such as "SUCCESS STORIES".
- Panels and cards are moderately rounded. Measure each one from the reference rather than assuming a value.
- The only fully round element is the 64px chat button.
- Outlined tags use 1px signal-green borders on navy. Outline buttons use 2px white or black borders.
- Section edges use illustrated organic shapes (foliage, grass), not wave dividers.

## Components

- **Header:**
  - On dark-hero pages: transparent over navy, with white 20/500 nav titles, an outline-white "Free Trial" button, and a filled Footer Ink "Request Demo" button.
  - On light-hero pages: dark text, with Free Trial switching to a dark outline or an electric-blue fill.
  - Menus open **on hover**, with a fade-in. **Platform** opens a white, rounded, 1320px three-column mega-panel. Its first two columns (Essential Suite, Built for You) are icon-tile lists, and the third (Best in Class) is a pale-grey column with arrow links and the bear mascot. **Resources** and **Why Trackier** open about 365px dropdowns with icons. An open trigger turns brand pink with its caret flipped.
  - At 1024px and below, a menu toggle (which becomes ✕) replaces the inline menu. It opens a compact dark dropdown of the 4 top-level items, each expanding into the white card. The header CTAs are hidden at this width, and page scrolling is not locked.
  - Hover: Request Demo goes from Footer Ink to Signal Green with Midnight Navy text. Free Trial's outline text and border turn Signal Green.
- **Focus** (from the reference): every focusable element uses `outline: 2px solid #000; outline-offset: 2px; box-shadow: 0 0 0 4px #fff`.
- **Buttons** (all 18/600, about 42px tall, 0.3–0.4s transitions; most have **no visible hover change**, and the hero "Book a Demo" text turns Signal Green):
  - dark fill (Midnight Navy or Graphite);
  - green fill with navy text and a trailing arrow;
  - outline white or black;
  - pink fill;
  - "Learn More": a small 1px-outlined text button with an arrow.
- **Eyebrow tag:** a small outlined label above the H1, with a 1px green border on navy and white text, for example "Partner Marketing Platform".
- **Industry card:** a mint-tinted card with an icon tile, a forest-green 20/700 title, justified 18/500 body text, and a "Learn More" button. On hover its background turns white.
- **Image box** (Performance features): on hover it gains a 5px radius and `0 0 23px 7px rgba(0,0,0,.1)`, the only hover shadow in the system.
- **Feature tabs:**
  - On desktop: a row of 5 tab buttons (icon plus label). The selected tab has an ice-blue fill. Below it, an ice-blue panel holds the copy, 3 sub-items with pink icon tiles, and an illustration.
  - On mobile: an accordion.
- **Testimonial carousel:** a vertical, auto-advancing list (3 visible, 5s interval, 300ms transition) inside the navy Accolades card, with dot navigation. Other pages use a horizontal testimonial carousel.
- **Logo strip:** a horizontal auto-advancing carousel showing 5 logos per view on desktop and 2 on mobile, advancing every 3s with a 500ms transition.
- **FAQ accordion** (measured 2026-12-20, `shared-sections.json`):
  - A 1050px centred list of `#ECF5FF` rows, 16px apart, with 5px radius.
  - Question rows have 16px/30px/16px/40px padding and **20/20 600** text (an earlier measurement read 26/700 from the h3 wrapper; the visible text is 20/600). Text is Midnight Navy, Electric Blue when open, with a 16px `#007CFF` plus icon.
  - Answers are 20/25 500 justified on the same background, with 0/32/17/40px padding and inline links in `#CC3366`.
  - The first item is open by default.
  - At ≤767px: 10px padding, 19px questions, 16px answers.
- **Inputs:** 52px tall, white, with a 1px Hairline border, 5px radius, 13px padding and 16px text.
- **Chat button:** a 64px Deep Ink circle with a 💬 glyph, fixed at the right edge of every page.
- **Counters** (About Us): accent-coloured number plus a suffix, with a label below, in light grey tiles.
- **Leader card** (About Us): a dark-slate horizontal card with a sunflower-coloured name, ice-blue quote text and a portrait cut-out.

## Do's and Don'ts

### Do:
- **Do** take every colour, size, radius and timing from the frontmatter or `computed.json`. If a value is missing, measure it from the reference.
- **Do** keep the hero's rotating accent word: Brands #FF507E, Ad Networks #356AFF, Ad Agencies #27DB94. It changes every 3000ms with a 500ms fade-and-slide (±20px).
- **Do** use fadeInUp entrance animations with 150ms stagger steps where the reference does, and turn them off under reduced motion.
- **Do** reproduce mascot and foliage illustrations from the reference's own image files.

### Don't:
- **Don't** add gradients, glassmorphism, glows or decorative blobs that the reference doesn't have. The only soft glow is the existing pink-to-blue haze behind "Now Inside Your AI Assistant".
- **Don't** make the header sticky. The reference header is static.
- **Don't** round buttons beyond 5px (8px for the MCP pill).
- **Don't** use Gilroy font files from trackier.com, and don't use generic placeholder illustrations.
