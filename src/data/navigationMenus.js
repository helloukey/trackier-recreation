// Header menu contents (lazy chunk: only needed when a menu opens), verbatim from trackier.com (captured 2026-12-20: reference/measurements/states.json, shell.json).
// Icons are the reference's inline SVG markup (src/assets/icons/SOURCES.md). Hrefs resolve via lib/links.js.
import iconAffiliateTrackingSoftware from '../assets/icons/menu-affiliate-tracking-software.svg?raw';
import iconAutomatedInvoicing from '../assets/icons/menu-automated-invoicing.svg?raw';
import iconBanking from '../assets/icons/menu-banking.svg?raw';
import iconBlogs from '../assets/icons/menu-blogs.svg?raw';
import iconCampaignManagement from '../assets/icons/menu-campaign-management.svg?raw';
import iconCareers from '../assets/icons/menu-careers.svg?raw';
import iconCaseStudies from '../assets/icons/menu-case-studies.svg?raw';
import iconChecklist from '../assets/icons/menu-checklist.svg?raw';
import iconCompareUs from '../assets/icons/menu-compare-us.svg?raw';
import iconContactUs from '../assets/icons/menu-contact-us.svg?raw';
import iconEBooksAndGuides from '../assets/icons/menu-e-books-and-guides.svg?raw';
import iconECommerce from '../assets/icons/menu-e-commerce.svg?raw';
import iconFintech from '../assets/icons/menu-fintech.svg?raw';
import iconFraudPrevention from '../assets/icons/menu-fraud-prevention.svg?raw';
import iconGlossary from '../assets/icons/menu-glossary.svg?raw';
import iconIndustryReports from '../assets/icons/menu-industry-reports.svg?raw';
import iconMarketingAnalytics from '../assets/icons/menu-marketing-analytics.svg?raw';
import iconMarketingAutomation from '../assets/icons/menu-marketing-automation.svg?raw';
import iconMediaNetworks from '../assets/icons/menu-media-networks.svg?raw';
import iconNewsroom from '../assets/icons/menu-newsroom.svg?raw';
import iconPartnerEcosystem from '../assets/icons/menu-partner-ecosystem.svg?raw';
import iconPerformanceMarketingSoftware from '../assets/icons/menu-performance-marketing-software.svg?raw';
import iconProductUpdates from '../assets/icons/menu-product-updates.svg?raw';
import iconSaas from '../assets/icons/menu-saas.svg?raw';
import iconSecurityAndCompliance from '../assets/icons/menu-security-and-compliance.svg?raw';
import iconSocialImpact from '../assets/icons/menu-social-impact.svg?raw';
import iconTravel from '../assets/icons/menu-travel.svg?raw';
import iconWatchroom from '../assets/icons/menu-watchroom.svg?raw';
import iconWhitepaper from '../assets/icons/menu-whitepaper.svg?raw';
import iconWhoWeAre from '../assets/icons/menu-who-we-are.svg?raw';

export const PLATFORM_GROUPS = [
  {
    heading: "Essential Suite",
    items: [
      { label: "Marketing Analytics", href: "/marketing-analytics/", icon: iconMarketingAnalytics },
      { label: "Automated Invoicing", href: "/automated-invoicing", icon: iconAutomatedInvoicing },
      { label: "Campaign Management", href: "/campaign-management/", icon: iconCampaignManagement },
      { label: "Marketing Automation", href: "/marketing-automation", icon: iconMarketingAutomation },
      { label: "Fraud Prevention", href: "/fraud-prevention/", icon: iconFraudPrevention },
    ],
  },
  {
    heading: "Built for You",
    items: [
      { label: "E-Commerce", href: "/ecommerce-affiliate-marketing-software/", icon: iconECommerce },
      { label: "Banking", href: "/bank-affiliate-marketing-software/", icon: iconBanking },
      { label: "Fintech", href: "/fintech-affiliate-marketing-software/", icon: iconFintech },
      { label: "Travel", href: "/travel-affiliate-management-software/", icon: iconTravel },
      { label: "Media & Networks", href: "/media-and-networks/", icon: iconMediaNetworks },
      { label: "SaaS", href: "/saas-affiliate-management-software/", icon: iconSaas },
    ],
  },
  {
    heading: "Best in Class",
    items: [
      { label: "Performance Marketing Software", href: "/performance-marketing-software/", icon: iconPerformanceMarketingSoftware , lines: ["Performance Marketing", "Software"] },
      { label: "Affiliate Tracking Software", href: "/affiliate-tracking-software/", icon: iconAffiliateTrackingSoftware , lines: ["Affiliate Tracking", "Software"] },
      { label: "Partner Ecosystem", href: "https://trackier.com/partner-ecosystem/", icon: iconPartnerEcosystem , lines: ["Partner", "Ecosystem"] },
    ],
  },
];

export const RESOURCES = [
  { label: "Glossary", href: "/glossary/", icon: iconGlossary },
  { label: "Blogs", href: "/blog", icon: iconBlogs },
  { label: "Case Studies", href: "/case-studies", icon: iconCaseStudies },
  { label: "E-Books and Guides", href: "/e-books-and-guides", icon: iconEBooksAndGuides },
  { label: "Industry Reports", href: "https://trackier.com/industry-reports/", icon: iconIndustryReports },
  { label: "Checklist", href: "https://trackier.com/checklist/", icon: iconChecklist },
  { label: "Product Updates", href: "https://trackier.com/product-updates/", icon: iconProductUpdates },
  { label: "Whitepaper", href: "/whitepaper", icon: iconWhitepaper },
  { label: "Watchroom", href: "https://www.youtube.com/@wearetrackier", icon: iconWatchroom },
];

export const WHY_TRACKIER = [
  { label: "Who We Are", href: "/about-us", icon: iconWhoWeAre },
  { label: "Careers", href: "/career", icon: iconCareers },
  { label: "Newsroom", href: "/newsroom", icon: iconNewsroom },
  { label: "Contact Us", href: "/contact-us", icon: iconContactUs },
  { label: "Compare Us", href: "/compare-us", icon: iconCompareUs },
  { label: "Security and Compliance", href: "https://trackier.com/trackier-security-compliance-protection-you-trust/", icon: iconSecurityAndCompliance },
  { label: "Social Impact", href: "https://trackier.com/social-impact/", icon: iconSocialImpact },
];

