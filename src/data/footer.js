// Footer, verbatim from trackier.com (captured 2026-12-20: reference/measurements/shell.json).
// `newTab: true` only where the reference uses target="_blank" (contracts/routes.md).
import logo from '../assets/shared/trackier-logo.avif';
import badgeCcpaCompliance from '../assets/shared/group-1000004465.webp';
import badgeCcpaReady from '../assets/shared/image-18-1.avif';
import badgeIas from '../assets/shared/image-2154-1.avif';
import badgeIso from '../assets/shared/logo-shape.webp';
import badgeGdpr from '../assets/shared/group-2.avif';
import socialLinkedin from '../assets/icons/social-linkedin.svg?raw';
import socialFacebook from '../assets/icons/social-facebook.svg?raw';
import socialInstagram from '../assets/icons/social-instagram.svg?raw';
import socialYoutube from '../assets/icons/social-youtube.svg?raw';
import socialX from '../assets/icons/social-x.svg?raw';

export const FOOTER_LOGO = { src: logo, alt: 'Trackier Logo', width: 388, height: 48 };

export const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Automated Invoicing", href: "/automated-invoicing" },
      { label: "Marketing Automation", href: "/marketing-automation" },
      { label: "Fraud Prevention", href: "/fraud-prevention/" },
      { label: "Marketing Analytics", href: "/marketing-analytics/" },
      { label: "Campaign Management", href: "/campaign-management/" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Saas", href: "https://trackier.com/saas-affiliate-management-software/" },
      { label: "Travel", href: "https://trackier.com/travel-affiliate-management-software/" },
      { label: "Banking", href: "https://trackier.com/bank-affiliate-marketing-software/" },
      { label: "E-Commerce", href: "https://trackier.com/ecommerce-affiliate-marketing-software/" },
      { label: "Fintech", href: "https://trackier.com/fintech-affiliate-marketing-software/" },
      { label: "Media and Networks", href: "/media-and-networks/" },
    ],
  },
  {
    heading: "Why Trackier",
    links: [
      { label: "Who We Are", href: "/about-us" },
      { label: "Careers", href: "/career/" },
      { label: "Newsroom", href: "/newsroom/" },
      { label: "Contact Us", href: "/contact-us/" },
      { label: "Compare Us", href: "/compare-us/" },
      { label: "Awards and Recognition", href: "/awards-and-recognition" },
      { label: "Security and Compliance", href: "/trackier-security-compliance-protection-you-trust" },
      { label: "Social Impact", href: "/social-impact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog", href: "/blog/" },
      { label: "Glossary", href: "/glossary/" },
      { label: "Case Studies", href: "/case-studies/" },
      { label: "Knowledge Base", href: "https://help.trackier.com/en/", newTab: true },
      { label: "Publisher API Doc", href: "https://api-docs.trackier.io/docs/perf-pub-api-docs/7d7214a70a6ba-trackier-publisher-api-docs", newTab: true },
      { label: "Network API Doc", href: "https://api-docs.trackier.io/docs/perf-admin-api-docs/943fa3601232f-trackier-admin-api-docs", newTab: true },
      { label: "Industry Reports", href: "https://trackier.com/industry-reports/" },
      { label: "Whitepaper", href: "/whitepaper" },
    ],
  },
  {
    heading: "Quick Links",
    links: [
      { label: "Referral Program", href: "/referral-partner/" },
      { label: "Affiliate Link Checker", href: "/affiliate-link-checker/" },
      { label: "Performance Marketing Software", href: "/performance-marketing-software/" },
      { label: "Trackier Academy", href: "https://academyv2.trackier.com/", newTab: true },
      { label: "Affiliate Marketing Platform", href: "/affiliate-marketing-platform/" },
      { label: "Influencer Tracking Software", href: "/influencer-tracking-software" },
      { label: "E-Commerce Affiliate Tracking", href: "https://trackier.com/e-commerce-affiliate-tracking/" },
      { label: "Trackier Threads", href: "/trackier-threads" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/trackier/?originalSubdomain=in', newTab: true, icon: socialLinkedin },
  { label: 'Facebook', href: 'https://www.facebook.com/trackier', newTab: true, icon: socialFacebook },
  { label: 'Instagram', href: 'https://www.instagram.com/trackierhq/', newTab: true, icon: socialInstagram },
  { label: 'YouTube', href: 'https://www.youtube.com/@wearetrackier', newTab: true, icon: socialYoutube },
  { label: 'X', href: 'https://twitter.com/trackierhq', newTab: true, icon: socialX },
];

export const LEGAL_LINKS = [
  { label: "Billing Policy", href: "/billing-policy/" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export const COPYRIGHT = '©2025 CloudStuff Technology Pvt Ltd.';

/** Reference compliance badges, in order (rendered 30px tall at ≥768px; 90×50 boxes at ≤767px). */
export const BADGES = [
  { src: badgeCcpaCompliance, alt: 'CCPA Compliance', width: 230, height: 100 },
  { src: badgeCcpaReady, alt: 'CCPA READY', width: 163, height: 60 },
  { src: badgeIas, alt: 'IAS', width: 68, height: 68 },
  { src: badgeIso, alt: 'ISO', width: 122, height: 100 },
  { src: badgeGdpr, alt: 'General Data Protection Regulation', width: 232, height: 90 },
];

/** Recreation notice (spec FR-043): the only addition to the reference design. */
export const RECREATION_NOTICE = 'Unofficial recreation for demonstration purposes. Not affiliated with Trackier.';
