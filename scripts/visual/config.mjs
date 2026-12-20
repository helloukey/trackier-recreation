// Shared configuration for the visual-verification tooling (T032, contracts/visual-verification.md).
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const FEATURE_DIR = path.join(ROOT, 'specs/001-trackier-site-recreation');
export const REFERENCE_DIR = path.join(FEATURE_DIR, 'reference');
export const DIFF_DIR = path.join(FEATURE_DIR, 'visual-diff');
export const SECTION_MAP = path.join(REFERENCE_DIR, 'section-map.json');
export const BASE_URL = process.env.VISUAL_BASE_URL ?? 'http://localhost:4173';

/** Reference page ids (screenshot / computed.json keys) → in-scope routes. */
export const PAGES = {
  home: '/',
  'performance-marketing-software': '/performance-marketing-software/',
  'affiliate-tracking-software': '/affiliate-tracking-software/',
  'affiliate-marketing-platform': '/affiliate-marketing-platform/',
  pricing: '/pricing/',
  'about-us': '/about-us/',
  'request-demo': '/request-demo/',
};
export const WIDTHS = [375, 768, 1280, 1440];
export const OVERFLOW_WIDTHS = [320, 1920];

// Same user agents and device metrics as research/tools/capture.mjs (the reference capture).
export const IPHONE_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
export const DESKTOP_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

/** Browser-context options for a capture width: mobile emulation below 768, iPhone UA below 1024 (as the reference). */
export function contextOptions(width) {
  const mobile = width < 768;
  return {
    viewport: { width, height: mobile ? 812 : 900 },
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
    userAgent: width < 1024 ? IPHONE_UA : DESKTOP_UA,
    // Carousels stay on slide 1 and the hero word on "Brands": the app disables autoplay/rotation under reduced
    // motion (ui/Carousel, useRotatingWord), so no test-only hooks are needed in the app (contract step 4).
    reducedMotion: 'reduce',
  };
}

/*
 * states.json hover entries → the matching recreation element. The reference selectors (Elementor classes) do not
 * exist here, so each entry names its recreation counterpart. Entries whose element is not built yet are reported
 * as "pending". NB: states.json's two header keys are swapped relative to their labels (index 0 in the reference
 * DOM is the outline Free Trial, index 1 the filled Request Demo); they are mapped here by what changes.
 */
export const HOVER_TARGETS = {
  'header-request-demo': { selector: 'header a[href^="https://trackier.com/free-trial"]', index: 0 },
  'header-free-trial': { selector: 'header a[href="/request-demo/"]', index: 0 },
  'hero-book-demo': { selector: '[data-section="home.hero"] a[href="/request-demo/"]', index: 0 },
  'hero-explore-platform': { selector: '[data-section="home.hero"] button', index: 0 },
  'industry-learn-more': { selector: '[data-section="home.industries"] a', index: 0 },
  'mcp-pill': { selector: 'main a[href*="trackier-mcp"]', index: 0 },
  'faq-question': { selector: '[data-section="home.faq"] button[aria-expanded]', index: 1 },
  'feature-tab': { selector: '[data-section="home.features"] [role="tab"]', index: 1 },
  // states.json recorded no change because it measured the title container; the reference's own rule
  // `.header-menu .e-n-menu-item .e-n-menu-title:hover .e-n-menu-title-text { color: rgb(255, 80, 126) !important }`
  // (states.json hoverRules['/']['nav-title']) turns the text pink. That rule is the evidence used here.
  'nav-title': { selector: 'header .nav-title', index: 1, expect: { color: { to: 'rgb(255, 80, 126)' } } },
  'footer-link': { selector: 'footer a[href="/about-us/"]', index: 0 },
  'footer-social': { selector: 'footer a[href*="linkedin.com"]', index: 0 },
  'pricing-trial-button': { selector: 'main a[href*="free-trial"]', index: 0 },
  'pricing-feature-card': { selector: '[data-section="pricing.features"] article', index: 0 },
  'about-view-roles': { selector: 'main a[href*="/career"]', index: 0 },
  'perf-free-trial': { selector: '[data-section="performance.hero"] a[href*="free-trial"]', index: 0 },
};

/** states.json property names → computed-style properties compared after hover. */
export const HOVER_PROPS = { color: 'color', bg: 'backgroundColor', borderColor: 'borderTopColor', shadow: 'boxShadow', radius: 'borderTopLeftRadius' };

/*
 * Heading-level differences accepted under the CLAUDE.md fidelity rule (invisible accessibility fixes), so the
 * automated text+level check does not re-fail on them. Recorded in design-review.md (Phase 2 shell).
 */
export const HEADING_LEVEL_EXCEPTIONS = [
  {
    texts: ['Platform', 'Solutions', 'Why Trackier', 'Resources', 'Quick Links'],
    ref: 'h4',
    rec: 'h2',
    reason: 'Footer column headings: the reference uses h4 with no h2/h3 above them in the footer; h2 keeps a valid heading order (WCAG 1.3.1). Same size, weight and line height.',
  },
];

export const pageIdForPath = (p) => Object.entries(PAGES).find(([, route]) => route === p)?.[0];
