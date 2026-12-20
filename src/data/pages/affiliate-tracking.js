// Affiliate Tracking Software page content (T046), verbatim from research/page-dumps/affiliate-tracking-software.txt
// (trackier.com, captured 2026-12-19/20). Do not paraphrase (FR-015/FR-016). Section ids: reference/section-map.json.
import heroArt from '../../assets/affiliate-tracking/trackier-affiliate-software-top-banner.svg';
import f1 from '../../assets/affiliate-tracking/multiple-tracking-options-to-suit-your-specific-needs.svg';
import f2 from '../../assets/affiliate-tracking/cross-device-tracking-for-a-holistic-view-of-your-campaign-performance.svg';
import f3 from '../../assets/affiliate-tracking/move-ahead-of-traditional-tracking.svg';
import f4 from '../../assets/affiliate-tracking/simplify-the-user-journey-with-our-deeplinking-solution.svg';
import f5 from '../../assets/affiliate-tracking/your-privacy-is-our-priority.svg';
import tAnalytics from '../../assets/affiliate-tracking/marketing-analytics-1-1.avif';
import tPayouts from '../../assets/affiliate-tracking/payouts-commissions-automation-1.avif';
import tReports from '../../assets/affiliate-tracking/customisable-reporting-2.avif';
import tFraud from '../../assets/affiliate-tracking/fraud-shields-1-1.avif';
import watermark from '../../assets/affiliate-tracking/partners-watermark.svg';
import lOpen from '../../assets/affiliate-tracking/open.svg';
import lTimes from '../../assets/affiliate-tracking/times-internet.svg';
import lWakefit from '../../assets/affiliate-tracking/wakefit.svg';
import lOlx from '../../assets/affiliate-tracking/olx.svg';
import lGrabon from '../../assets/affiliate-tracking/grab-on.svg';
import lXapads from '../../assets/affiliate-tracking/xapads.svg';
import ctaArt from '../../assets/affiliate-tracking/cta-footer-image.svg';

export const AFFILIATE_TRACKING_TITLE = 'Affiliate Tracking Software with Real-Time Insights | Trackier';

export const HERO = {
  eyebrow: 'Affiliate Tracking Software',
  title: 'Affiliate Tracking Software for',
  accent: 'Full-Funnel Attribution',
  body: 'Use affiliate tracking software and conversion tracking to monitor every click across platforms and partners, optimizing for lead generation performance.',
  requestDemo: { label: 'Request Demo', href: '/request-demo/' },
  freeTrial: { label: 'Free Trial', href: '/free-trial/' },
  visual: { src: heroArt, alt: 'Affiliate tracking dashboard illustration', width: 500, height: 500, priority: 'high' },
};

const art = (src) => ({ src, alt: '', width: 500, height: 310 });

export const TRACKING = {
  heading: ['Your Affiliate Tracking Tool', 'for Smarter, Click-Level Attribution'],
  body: 'Stay ahead with a tracking platform that continuously updates to meet your digital marketing needs for attribution, partner analytics, campaign management, and compliance across web and app, supporting all your partner programs.',
  blocks: [
    { title: 'Flexible Affiliate Link Software & Tracking Methods to Match Your Strategy', body: 'Trackier’s affiliate tracking software supports multiple click tracking options tailored to your unique setup, including ecommerce affiliate tracking. Our API-based tracking ensures unmatched accuracy and reliability with built-in fraud detection. You can also implement universal tracking tags, cookie tracking (fully ITP-compliant), or traditional pixel and gateway methods to monitor and optimize affiliate conversions and commission tracking with precision.', image: art(f1), align: 'imageStart' },
    { title: 'Cross-Device Tracking in Your Affiliate Marketing Software', body: 'Understand the complete user journey across desktops, tablets, mobile devices, and affiliate networks with ecommerce affiliate tracking. Our cross-device tracking API integration enables performance marketers to map each interaction, ensuring every click, lead tracking, and sales tracking is attributed accurately. Get a comprehensive view of your campaign impact, from commission management to payment processing.', image: art(f2), align: 'imageEnd' },
    { title: 'Go Beyond Cookie-Based Affiliate Tracking', body: 'With rising restrictions on third-party cookies and frequent browser updates, traditional tracking methods like tracking pixels are becoming unreliable. Trackier helps you stay ahead with modern, API-powered referral tracking solutions for multi-level marketing and ecommerce affiliate tracking. Say goodbye to disrupted attribution. Our platform is built for future-proof customer acquisition and marketing automation.', image: art(f3), align: 'imageStart' },
    { title: 'Seamless Deep Linking from Web to App', body: 'Boost user engagement and conversion rates with Trackier’s intelligent deep linking and ecommerce affiliate tracking. Whether it’s routing users across SaaS platforms or between landing pages, our multi-channel tracking solution creates a frictionless path to the most relevant content, ensuring better sales attribution and referral marketing for influencer marketing and network management.', image: art(f4), align: 'imageEnd' },
    { title: 'Built-In Privacy Compliance and Secure Data Handling', body: 'We prioritize user data protection while helping advertisers and publishers stay compliant with global regulations like GDPR, CCPA, and more. Trackier uses advanced hashing encryption for e-commerce platforms to ensure no PII is ever compromised, enabling real-time analytics and data analytics. With ecommerce affiliate tracking, your affiliate tracking becomes not just powerful, but also real-time reporting-first.', image: art(f5), align: 'imageStart' },
  ],
};

const tile = (src) => ({ src, alt: '', width: 640, height: 640 });

export const PARTNERS = {
  heading: 'Smarter Partner Management for Scalable Growth',
  paragraphs: [
    ['Whether you’re managing web or mobile campaigns, Trackier’s partner management solutions are built to scale with your business, supporting everything from affiliate network growth to referral programs.'],
    [
      'Our platform empowers performance marketers to streamline partner onboarding, manage affiliate links, automate workflows, and drive measurable growth, enhancing both efficiency and ROI at every stage through robust affiliate management. For teams looking to expand beyond simple affiliate programs, exploring a reliable ',
      { text: 'partner marketing software', href: 'https://trackier.com/what-is-partner-marketing-a-comprehensive-guide/' },
      ' can help manage a wider range of collaborations from one platform.',
    ],
  ],
  slide: {
    title: 'Performance Marketing Software',
    body: 'Track, measure, and optimize affiliate program performance, including mobile tracking, using Trackier’s analytics software, which includes deep ROI analysis tools and precise revenue sharing features.',
    tiles: [
      { label: 'Marketing Analytics', href: 'https://trackier.com/marketing-analytics/', image: tile(tAnalytics) },
      { label: 'Automated Payouts', href: 'https://trackier.com/automated-invoicing/', image: tile(tPayouts) },
      { label: 'Customized Reports', href: 'https://trackier.com/marketing-automation/', image: tile(tReports) },
      { label: 'Fraud Prevention', href: 'https://trackier.com/fraud-prevention/', image: tile(tFraud) },
    ],
    cta: { label: 'Explore the Platform', href: 'https://trackier.com/request-demo/' },
    watermark: { src: watermark, width: 190, height: 23 },
  },
};

export const CUSTOMERS = {
  heading: 'Fast growing companies using Trackier',
  subheading: 'TRUSTED BY 1500+ HAPPY CUSTOMERS ACROSS 20+ COUNTRIES',
  cta: { label: 'Read case studies', href: '/case-studies/' },
  logos: [
    { src: lOpen, alt: 'Open', width: 200, height: 120 },
    { src: lTimes, alt: 'Times Internet', width: 200, height: 120 },
    { src: lWakefit, alt: 'Wakefit', width: 200, height: 120 },
    { src: lOlx, alt: 'OLX', width: 200, height: 120 },
    { src: lGrabon, alt: 'GrabOn', width: 200, height: 120 },
    { src: lXapads, alt: 'Xapads', width: 154, height: 117 },
  ],
};

export const CTA = {
  title: 'Combine your mobile and web attribution in one',
  accent: 'Dashboard.',
  body: ['Tons of insightful data from mobile and web attribution. One dashboard to record it all. Time to upgrade your ', { text: 'partner marketing strategies', href: 'https://trackier.com/b2b-partnerships-tips-and-more/' }, ' with Trackier.'],
  cta: { label: 'Get the quotation', href: 'https://trackier.com/pricing/' },
  art: { src: ctaArt, alt: '', width: 462, height: 318 },
};

export const FAQ_HEADING = 'Frequently Asked Questions';
