// Affiliate Marketing Platform page content (T046), verbatim from research/page-dumps/affiliate-marketing-platform.txt
// (trackier.com, captured 2026-12-19/20). Do not paraphrase (FR-015/FR-016). Section ids: reference/section-map.json.
import heroBanner from '../../assets/affiliate-platform/affiliate-marketing-banner.avif';
import readyToScale from '../../assets/affiliate-platform/ready-to-scale.avif';
import blindSpots from '../../assets/affiliate-platform/blind-spots.avif';
import flexible from '../../assets/affiliate-platform/flexible.avif';
import commission from '../../assets/affiliate-platform/commission-automation.avif';
import reporting from '../../assets/affiliate-platform/reporting.avif';
import trafficQuality from '../../assets/affiliate-platform/traffic-quality.avif';
import whitepaper from '../../assets/affiliate-platform/explore-whitepaper.avif';
import audienceFox from '../../assets/affiliate-platform/audience-fox.svg';
import arrowRight from '../../assets/icons/ap-arrow-right.svg?raw';
import bs1 from '../../assets/icons/ap-blind-spots-1.svg?raw';
import bs2 from '../../assets/icons/ap-blind-spots-2.svg?raw';
import bs3 from '../../assets/icons/ap-blind-spots-3.svg?raw';
import bs4 from '../../assets/icons/ap-blind-spots-4.svg?raw';
import at1 from '../../assets/icons/ap-attribution-1.svg?raw';
import at2 from '../../assets/icons/ap-attribution-2.svg?raw';
import at3 from '../../assets/icons/ap-attribution-3.svg?raw';
import at4 from '../../assets/icons/ap-attribution-4.svg?raw';
import cm1 from '../../assets/icons/ap-commission-1.svg?raw';
import cm2 from '../../assets/icons/ap-commission-2.svg?raw';
import cm3 from '../../assets/icons/ap-commission-3.svg?raw';
import cm4 from '../../assets/icons/ap-commission-4.svg?raw';
import rp1 from '../../assets/icons/ap-reporting-1.svg?raw';
import rp2 from '../../assets/icons/ap-reporting-2.svg?raw';
import rp3 from '../../assets/icons/ap-reporting-3.svg?raw';
import rp4 from '../../assets/icons/ap-reporting-4.svg?raw';
import fr1 from '../../assets/icons/ap-fraud-1.svg?raw';
import fr2 from '../../assets/icons/ap-fraud-2.svg?raw';
import fr3 from '../../assets/icons/ap-fraud-3.svg?raw';
import fr4 from '../../assets/icons/ap-fraud-4.svg?raw';

export const AFFILIATE_PLATFORM_TITLE = 'Affiliate Marketing Platform - Trackier';

export const HERO = {
  eyebrow: 'Affiliate Marketing Platform',
  // Reference H1: "All‑in‑one" / "Affiliate Marketing Platform" (pink) / "for Partnerships", non-breaking hyphens kept.
  lines: ['All‑in‑one', 'Affiliate Marketing Platform', 'for Partnerships'],
  body: 'An affiliate marketing platform helps businesses manage affiliates, track conversions, automate commissions, and measure ROI from system for ecommerce, SaaS, banks, agencies, and modern teams.',
  requestDemo: { label: 'Request Demo', href: '/request-demo' },
  freeTrial: { label: 'Free Trial', href: '/free-trial/' },
  visual: { src: heroBanner, alt: 'Affiliate marketing platform dashboard with the Trackier fox mascot', width: 891, height: 512, priority: 'high' },
};

export const INTRO = {
  heading: ['Affiliate Marketing Platform Software for Tracking and', 'Managing Affiliates'],
  body: [
    'An affiliate marketing platform records affiliate‑driven clicks, conversions, and revenue while ensuring accurate attribution and ',
    { text: 'automated invoicing', href: 'https://trackier.com/automated-invoicing/' },
    '. Modern affiliate marketing platforms support privacy‑friendly tracking, flexible commission models, fraud detection, and real‑time analytics.',
  ],
};

/** Card tints measured on affiliate-marketing-platform@1440 (pixel samples): rows of blue, yellow, green. */
export const USE_CASES = {
  heading: 'Built for Every Affiliate Use Case',
  cards: [
    {
      id: 'ecommerce',
      tone: 'blue',
      title: ['Affiliate Marketing', 'Platform for e-Commerce'],
      points: ['Track product-level sales and order value', 'Measure repeat purchases and customer lifetime value', 'Attribute coupon and promo-code driven sales', 'Track influencer-led conversions accurately', 'Set dynamic commissions by SKU, order value, or partner'],
    },
    {
      id: 'agencies',
      tone: 'blue',
      title: ['Agencies,Networks,', 'and Media Buyers'],
      points: ['Manage multiple advertisers and programs in one place', 'Control access with role-based permissions', 'Track performance across clients and partners', 'Consolidate reporting without manual effort', 'Scale affiliate operations efficiently'],
    },
    {
      id: 'saas',
      tone: 'yellow',
      title: ['Best Affiliate Marketing', 'Platforms for SaaS'],
      points: ['Track free trials, demos, and sign-ups', 'Attribute trial-to-paid conversions accurately', 'Manage recurring and lifetime commissions', 'Support long and multi-touch conversion cycles', 'Measure partner impact on MRR and retention'],
    },
    {
      id: 'mobile',
      tone: 'yellow',
      title: ['Mobile Apps', 'and D2C Brands'],
      points: ['Track app installs and post-install events', 'Measure in-app actions and purchases', 'Attribute conversions across devices', 'Support influencer and affiliate traffic together', 'Optimize performance-driven mobile campaigns'],
    },
    {
      id: 'influencer',
      tone: 'green',
      // Reference renders these two titles with natural wrapping (no forced break) at 1440.
      title: ['Influencer and Content-led Affiliate Programs'],
      points: ['Track affiliate links and promo codes', 'Measure conversions beyond likes and clicks', 'Attribute sales to creators accurately', 'Compare performance across creators and platforms', 'Reward partners based on real outcomes'],
    },
    {
      id: 'banks',
      tone: 'green',
      title: ['Affiliate Marketing Platform for Banks and Financial Services'],
      points: ['Track leads, applications, and account openings', 'Support event-based and milestone attribution', 'Enable compliance-ready and secure tracking', 'Monitor partner performance across regions', 'Maintain control over regulated user journeys'],
    },
  ],
  ready: {
    title: ['Ready to Scale', 'Your Affiliate Program?'],
    body: 'See how Trackier’s affiliate marketing platform can help you track smarter, automate commissions, and drive measurable growth.',
    cta: { label: 'Book A Demo', href: '/request-demo/' },
    arrow: arrowRight,
    image: { src: readyToScale, alt: '', width: 669, height: 416 },
  },
};

const img = (src, width, height) => ({ src, alt: '', width, height });

export const KEY_FEATURES = {
  heading: 'Key Features of the Affiliate Marketing Platform',
  blocks: [
    {
      id: 'blind-spots',
      title: ['Affiliate Tracking', 'Without Blind Spots'],
      body: 'Get complete visibility into affiliate performance across devices, channels, and touchpoints with accurate, privacy‑friendly tracking.',
      points: [
        { text: 'Track clicks, conversions, and events', icon: bs1 },
        { text: 'Attribute across devices and channels', icon: bs2 },
        { text: 'Support privacy-first tracking', icon: bs3 },
        { text: 'Scale tracking at high volumes', icon: bs4 },
      ],
      image: img(blindSpots, 849, 587),
      align: 'imageEnd',
    },
    {
      id: 'attribution',
      title: ['Flexible', 'Attribution Logic'],
      body: 'Control how conversions are credited across affiliates,\nchannels, and touchpoints to match your business\ngoals.',
      points: [
        { text: 'Use multiple attribution models', icon: at1 },
        { text: 'Support multi-touch journeys', icon: at2 },
        { text: 'Customize by campaign or partner', icon: at3 },
        { text: 'Align attribution with revenue', icon: at4 },
      ],
      image: img(flexible, 818, 653),
      align: 'imageStart',
    },
    {
      id: 'commission',
      title: ['Smart', 'Commission Automation'],
      body: 'Automate calculations and payouts with accuracy. Ensure partners are rewarded based on real performance data and predefined rules.',
      points: [
        { text: 'Set flexible commission structures', icon: cm1 },
        { text: 'Automate performance-based payouts', icon: cm2 },
        { text: 'Streamline approvals and calculations', icon: cm3 },
        { text: 'Reduce payout errors', icon: cm4 },
      ],
      image: img(commission, 843, 554),
      align: 'imageEnd',
    },
    {
      id: 'reporting',
      title: ['Real-Time', 'Reporting Dashboard'],
      body: 'Access live insights into affiliate performance, campaign ROI, and traffic quality from a single dashboard.',
      points: [
        { text: 'View real-time performance data', icon: rp1 },
        { text: 'Monitor affiliates and campaigns', icon: rp2 },
        { text: 'Identify top partners quickly', icon: rp3 },
        { text: 'Export reports on demand', icon: rp4 },
      ],
      image: img(reporting, 831, 637),
      align: 'imageStart',
    },
    {
      id: 'fraud',
      title: ['Fraud Detection', 'and Traffic Quality Checks'],
      body: 'Protect your affiliate program from invalid traffic and suspicious activity before it impacts ROI.',
      points: [
        { text: 'Detect fake or duplicate conversions', icon: fr1 },
        { text: 'Monitor suspicious traffic patterns', icon: fr2 },
        { text: 'Validate partner traffic quality', icon: fr3 },
        { text: 'Protect ROI and trust', icon: fr4 },
      ],
      image: img(trafficQuality, 891, 584),
      align: 'imageEnd',
    },
  ],
};

export const WHITEPAPER = {
  title: ['Explore Affiliate', 'Marketing Whitepapers'],
  body: 'Browse our collection of affiliate marketing whitepapers covering program strategy, attribution models, compliance, fraud prevention, and scaling frameworks. Access insights to help teams make partnership decisions.',
  cta: { label: 'Explore the Whitepaper', href: '/whitepaper' },
  image: img(whitepaper, 662, 439),
};

export const AUDIENCE = {
  accent: 'Built for Marketing',
  rest: 'and Partnership Teams',
  body: [
    'This affiliate marketing platform is built for performance marketing, growth, and partnership teams that need visibility and control. Recognized among the ',
    { text: 'best affiliate marketing software', href: 'https://trackier.com/affiliate-tracking-software/' },
    ', it helps you launch programs, onboard partners, set commissions, and track performance with seamless, enterprise-ready reporting.',
  ],
  art: { src: audienceFox, alt: '', width: 616, height: 195 },
};

export const FAQ_HEADING = 'Frequently Asked, Clearly Answered';
