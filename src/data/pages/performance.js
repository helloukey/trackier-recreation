// Performance Marketing Software page content (T046), verbatim from research/page-dumps/performance-marketing-software.txt
// (trackier.com, captured 2026-12-19/20). Do not paraphrase (FR-015/FR-016). Section ids: reference/section-map.json.
import heroArt from '../../assets/performance/performance-marketing-from-ideas-to-effective-marketing-strategies-weve-got-you-covered.svg';
import dash06 from '../../assets/performance/dashboard-06-min.png';
import dash07 from '../../assets/performance/dashboard-07-min-820x1024.png?format=avif';
import dash08 from '../../assets/performance/dashboard-08-min-820x1024-1.avif';
import dash09 from '../../assets/performance/dashboard-09-min-820x1024-1.avif';
import dash10 from '../../assets/performance/dashboard-10-min-820x1024.png?format=avif';
import featApi from '../../assets/performance/feature-rich-api-min-1.avif';
import featMta from '../../assets/performance/multi-touch-attribution-min-1.gif';
import featCoupon from '../../assets/performance/coupon-code-support-min.avif';
import featSmartlink from '../../assets/performance/smartlink-min.avif';
import featCurrency from '../../assets/performance/multi-currency-payout-min.avif';
import featPixel from '../../assets/performance/pixel-and-postback-management-min.avif';
import sol1 from '../../assets/performance/solution-1-e-commerce-pay-for-marketing-that-works.svg';
import sol2 from '../../assets/performance/solution-2-e-commerce-tracking-and-attributing-the-right-conversion-channels.svg';
import sol3 from '../../assets/performance/solution-3-e-commerce-protect-yourself-against-fraud-and-fraudsters.svg';
import sol4 from '../../assets/performance/solution-4-e-commerce-automate-solutions-and-have-a-transparent-process.svg';
import integrations from '../../assets/performance/performance-marketing-scaled-1.avif?w=720;1080;1440;2560&format=avif;webp&as=picture';
import ctaVisual from '../../assets/home/cta-dashboard-person.webp';
import ctaBadge1 from '../../assets/shared/group-1000004504.webp';
import ctaBadge2 from '../../assets/shared/group-1000004505.webp';
import ctaBadge3 from '../../assets/shared/group-1000004506-1.webp';
import ctaBadge4 from '../../assets/shared/group-1000004507.webp';
import tabNurture from '../../assets/icons/perf-tab-nurture.svg?raw';
import tabAutomations from '../../assets/icons/perf-tab-automations.svg?raw';
import tabData from '../../assets/icons/perf-tab-data.svg?raw';
import tabFraud from '../../assets/icons/perf-tab-fraud.svg?raw';
import tabRetention from '../../assets/icons/perf-tab-retention.svg?raw';
import chevronLeft from '../../assets/icons/perf-chevron-left.svg?raw';
import chevronRight from '../../assets/icons/perf-chevron-right.svg?raw';

export const PERFORMANCE_TITLE = 'Best Performance Marketing Software for Marketers | Trackier';

export const HERO = {
  eyebrow: 'Performance Marketing Software',
  titleAccent: 'From Ideas to Outcomes,',
  title: 'Performance Marketing That Scales',
  paragraphs: [
    [
      'Empower your partner, affiliate, and ',
      { text: 'influencer campaigns', href: '/influencer-marketing-campaigns/' },
      ' with a unified Performance Marketing Software solution across performance marketing platforms that delivers real-time traffic analysis, goal setting, multi-touch attribution, and automated optimization, while seamlessly aligning with marketing automation platforms and programmatic advertising solutions. Designed for scale, precision, and agility across digital channels, everything you need to turn strategy into ROI.',
    ],
    [
      'Many leading brands rely on ',
      { text: 'Trackier', href: 'https://trackier.com/' },
      ' to unify their performance marketing efforts, gain real-time insights, and monitor results through performance dashboards across all channels.',
    ],
  ],
  requestDemo: { label: 'Request Demo', href: '/request-demo/' },
  freeTrial: { label: 'Free Trial', href: '/free-trial/' },
  visual: { src: heroArt, alt: 'Performance marketing: from ideas to effective marketing strategies', width: 600, height: 600, priority: 'high' },
};

export const VALUE_STRIP = {
  heading: 'Faster Time-to-Launch | Full-Funnel Visibility | Built-In Automation',
  subheading: 'Accelerate growth with a performance marketing platform to save hours through smart workflows and rule-based optimization!',
};

const dash = (src, label, width = 820, height = 1024) => ({ src, alt: `${label} dashboard`, width, height });

export const NESTED_TABS = {
  label: 'Performance marketing platform features',
  tabs: [
    {
      id: 'nurture',
      title: 'Nurture the Relationship With Your Partners',
      icon: tabNurture,
      body: 'Send out targeted alerts about campaign metrics and payout rates using a performance marketing platform. Encourage referrals to keep your network growing. Share branded creatives with your affiliates as and when they ask for them, powered by intelligent tracking software and automation built for performance marketing.',
      image: dash(dash06, 'Partner relationship', 834, 1042),
    },
    {
      id: 'automations',
      title: 'Fire up the grid with automations',
      icon: tabAutomations,
      body: 'Once your campaign is up and running, another set of challenges might come your way. For instance, how to set a threshold for conversion rate, clear monthly or weekly payouts without hassling with calculators, KPI tracking, and monitor campaign metrics in real time across performance marketing platforms, retargeting software, digital advertising platforms, content marketing platforms, marketing automation, A/B testing tools, and affiliate marketing software. But you needn’t worry! Trackier has an automation for everything!',
      image: dash(dash07, 'Automations'),
    },
    {
      id: 'data',
      title: 'Become data powered',
      icon: tabData,
      body: 'If time is money, then data is the mint. Use performance marketing automation and customizable reporting features to draw real-time traffic records as per key parameters, e.g., customer segments, location, device, etc., and analyze performance metrics using web analytics tools. Get an overview of campaign performance in each digital marketing channel, including insights from influencer marketing platforms and programmatic advertising platforms, to find out what’s working (and what isn’t) with reliable tracking software built for performance marketing automation.',
      image: dash(dash08, 'Reporting'),
    },
    {
      id: 'fraud',
      title: 'Protect your interests with Fraud Shields',
      icon: tabFraud,
      body: 'Trackier’s fraud prevention tool sifts through the traffic/conversions brought by your partners to separate the usual suspects from the organic audience. Enrich your fraud shields with as many features as you need, receive real-time feedback, and let us handle all the rest, powering your advertising technology, supporting conversion rate optimization, strengthening your digital marketing efforts, and reinforcing your performance marketing tracking software ecosystem.',
      image: dash(dash09, 'Fraud shields'),
    },
    {
      id: 'retention',
      title: 'Improve your Customer Retention rate',
      icon: tabRetention,
      body: 'Try different sets of integrations, onboard new affiliates, or schedule hundreds of custom campaigns as part of seamless campaign management. Leverage workforce analytics, connect with marketing automation software, brand management software, and content marketing software, and take help from Trackier’s dedicated client success manager to explore all the possibilities at your fingertips with scalable performance marketing tracking software.',
      image: dash(dash10, 'Customer retention'),
    },
  ],
};

export const TESTIMONIALS = {
  tag: { label: 'SUCCESS STORIES', href: 'https://trackier.com/case-studies/' },
  heading: 'See How Leading Brands Drive Growth',
};

const box = (src, alt) => ({ src, alt, width: 400, height: 400 });

export const FEATURES = {
  heading: 'All-in-One Performance Marketing Platform',
  items: [
    { title: 'Robust API & Integrations', body: 'Connect seamlessly with CRMs, ad networks, and analytics tools.', image: box(featApi, '') },
    { title: 'Multi Touch Attribution', body: 'Track the full customer journey and assign credit where it’s due.', image: box(featMta, '') },
    { title: 'Coupon Code Engine', body: 'Launch, manage, and track promo codes with ease.', image: box(featCoupon, '') },
    { title: 'Smart Link Routing', body: 'Auto-redirect users to top-performing offers based on device, GEO & OS.', image: box(featSmartlink, '') },
    { title: 'Multi-Currency Payouts', body: 'Automate affiliate payments globally, manage compliance and localization with ease.', image: box(featCurrency, '') },
    {
      title: 'Pixel & Postback Management',
      body: 'Ensure precise event tracking across all digital channels and platforms using a performance marketing platform',
      image: box(featPixel, ''),
    },
  ],
};

const sol = (src) => ({ src, alt: '', width: 500, height: 300 });

/** Reference slider order at capture time starts on "Pay for marketing that works" (computed.json x70 slide). */
export const SOLUTIONS = {
  label: 'Performance marketing solutions',
  chevronLeft,
  chevronRight,
  slides: [
    {
      title: 'Pay for marketing that works',
      body: 'We follow the CPA model to get you the best ROI so you only pay for results. Drive your affiliates to get results by making commissions result-oriented, powered by intelligent performance marketing tracking software.',
      image: sol(sol1),
    },
    {
      title: 'Automate solutions and have a transparent process',
      body: 'Get complete and transparent statistics and develop a thriving partnership marketing channel. With Trackier, you can automate the transfer of order data, data analytics, payouts and more using robust tracking software for performance marketing.',
      image: sol(sol4),
    },
    {
      title: 'Reach your audience',
      body: 'Harness every digital channel. Clients are everywhere, and they are definitely on the partner sites, which include personal travel blogs, Instagram accounts, YouTube channels, and other platforms with a diverse audience. Automate systems to work with only the traffic channels you need.',
      image: sol(sol2),
    },
    {
      title: 'Protect yourself against fraud and fraudsters',
      body: 'Trackier’s progressive anti-fraud system automatically detects violations of various levels, so that brands don’t worry about their reputation\nwhile operating through secure performance marketing tracking software.',
      image: sol(sol3),
    },
  ],
};

export const INTEGRATIONS = {
  heading: 'Work With Tools You Know and Trust for Smarter Performance Marketing Automation',
  body: 'What if you could measure all of your marketing spends & revenue with one tool? Oh wait, You can\n— with reliable tracking software for performance marketing\n.',
  visual: { src: integrations, alt: 'Trackier integrations with Adjust, AppsFlyer, Branch, Shopify, Salesforce, Amazon and more', width: 2560, height: 1707 },
};

export const CTA = {
  lead: 'Tap Every User Attribution in',
  strong: 'Real Time with Trackier',
  badges: [
    { src: ctaBadge2, alt: 'G2 Easiest Setup 2024', width: 159, height: 180 },
    { src: ctaBadge3, alt: 'G2 Best Est. ROI 2024', width: 159, height: 180 },
    { src: ctaBadge4, alt: 'G2 Fastest Implementation 2024', width: 162, height: 180 },
    { src: ctaBadge1, alt: 'G2 High Performer 2024', width: 161, height: 180 },
  ],
  // The reference button's href is "#" (no destination); the link contract forbids "#", so it goes to the demo form.
  cta: { label: 'Request Your Demo Now', href: '/request-demo/' },
  visual: { src: ctaVisual, alt: '', width: 689, height: 299 },
};
