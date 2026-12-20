// Pricing page content (T065), verbatim from research/page-dumps/pricing.txt (trackier.com, 2026-12-19/20).
// The reference publishes NO prices, plans or comparison table: pricing is a personalised quote request (FR-017).
import heroArt from '../../assets/pricing/pricing-form.avif';
import ctaArt from '../../assets/pricing/still-comparing-person-penguin.avif';
import icon1 from '../../assets/icons/pricing-feature-1.svg?raw';
import icon2 from '../../assets/icons/pricing-feature-2.svg?raw';
import icon3 from '../../assets/icons/pricing-feature-3.svg?raw';
import icon4 from '../../assets/icons/pricing-feature-4.svg?raw';
import icon5 from '../../assets/icons/pricing-feature-5.svg?raw';
import icon6 from '../../assets/icons/pricing-feature-6.svg?raw';
import icon7 from '../../assets/icons/pricing-feature-7.svg?raw';
import icon8 from '../../assets/icons/pricing-feature-8.svg?raw';
import icon9 from '../../assets/icons/pricing-feature-9.svg?raw';
import icon10 from '../../assets/icons/pricing-feature-10.svg?raw';
import icon11 from '../../assets/icons/pricing-feature-11.svg?raw';
import icon12 from '../../assets/icons/pricing-feature-12.svg?raw';

export const PRICING_TITLE = 'Trackier Pricing | Flexible & Cost-Effective Business Plans';

export const HERO = {
  lead: 'Your Goals. Your Growth.',
  accent: 'Your Prices.',
  subheading: 'Get Your Personalized Price Estimate',
  art: { src: heroArt, alt: '', width: 842, height: 563, priority: 'high' }, // the LCP element on every width (T078)
};

export const TRIAL = { heading: 'Track the First 10,000 Conversions for Free', cta: { label: '30 Days Free Trial', href: '/free-trial/' } };

export const FEATURES = {
  heading: 'Turn Clicks Into Conversions',
  accent: 'With These Powerful Features',
  items: [
    { title: "Improved Conversions & Smarter Tracking", body: [{"text": "Trackier’s affiliate tracking software", "href": "https://trackier.com/affiliate-tracking-software/"}, " ensures every click and conversion is attributed correctly, giving full visibility into campaign performance and boosting ROI."], icon: icon1 },
    { title: "Real-time Analysis, Hourly Reports", body: ["Get hourly reports with insights on ROI and spend. Perfect for high-volume campaigns on performance marketing software."], icon: icon2 },
    { title: "Easy Campaign Setup", body: ["Create, start, and run campaigns in minutes with no dev help. Trackier simplifies workflows for fast-moving ", {"text": "affiliate marketing management", "href": "https://trackier.com/"}, "."], icon: icon3 },
    { title: "Tools That Partners Will Love", body: ["Give affiliates custom payout, real-time stats, and a branded portal. Our affiliate management software helps you build strong, performance-driven relationships."], icon: icon4 },
    { title: "Plug & Play Integrations", body: ["Link with analytics tools, eComm platforms, CRMs, and ad networks. It’s the most integration-friendly affiliate marketing software for your stack."], icon: icon5 },
    { title: "Time-Saving Automation", body: ["Set guidelines for traffic routing, fraud filters, payouts, and caps. Trackier operates during the time you sleep."], icon: icon6 },
    { title: "Advanced Fraud Prevention", body: ["Secure your ad spend automatically by preventing fake leads, blocking suspicious IPs, and flagging bots. All from one affiliate tracking tool."], icon: icon7 },
    { title: "Measurable Marketing Analytics", body: ["Segment data by partner, device, campaign, or geo. Use actual performance insights to support your strategies."], icon: icon8 },
    { title: "Invoice Automation", body: ["Handle global payouts in multiple currencies. Our affiliate marketing software automates invoices, commissions, and due dates for error-free finance ops."], icon: icon9 },
    { title: "Detailed User Control", body: ["Control user roles and permissions with enterprise-grade access. Perfect for agencies using affiliate tracking software across multiple clients or verticals."], icon: icon10 },
    { title: "Modules Tailored to Your Requirements", body: ["Trackier grows with you with tools for multi-vertical setups, influencer tracking, and mobile attribution."], icon: icon11 },
    { title: "White-Label & Custom Branding", body: ["Offer affiliates an easy brand experience. With Trackier’s white-label features, your affiliate marketing platform looks entirely like your own."], icon: icon12 },
  ],
};

export const FAQ_HEADING = 'Frequently Asked, Clearly Answered';

export const CTA = {
  heading: 'Still Comparing? We’ll Help You Decide',
  body: 'Receive personalized guidance from our experts. See why Trackier is the leading performance marketing tool by scheduling a demo.',
  cta: { label: 'Book a Demo', href: '/request-demo/' },
  art: { src: ctaArt, alt: '', width: 795, height: 464 },
};
