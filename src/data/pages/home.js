// Homepage content (T036), verbatim from research/page-dumps/home.txt (trackier.com, captured 2026-12-19/20).
// Do not paraphrase (FR-015/FR-016). Section ids: home.hero … home.faq (reference/section-map.json).
import heroVisual from '../../assets/home/group-1000006911-1-768x526.avif';
import heroDecor from '../../assets/home/banner-decor.svg';
import industriesFoliage from '../../assets/home/industries-foliage-fox.svg';
import accoladesGrass from '../../assets/home/accolades-hedgehog-grass.svg';
import ctaVisual from '../../assets/home/cta-dashboard-person.webp';
import ctaBadge1 from '../../assets/shared/group-1000004504.webp';
import ctaBadge2 from '../../assets/shared/group-1000004505.webp';
import ctaBadge3 from '../../assets/shared/group-1000004506-1.webp';
import ctaBadge4 from '../../assets/shared/group-1000004507.webp';
import learnMoreArrow from '../../assets/icons/home-learn-more-arrow.svg?raw';
import aiSparkle from '../../assets/icons/home-ai-sparkle.svg?raw';
import industryEcommerce from '../../assets/icons/home-industry-ecommerce.svg?raw';
import industryFintech from '../../assets/icons/home-industry-fintech.svg?raw';
import industryBanking from '../../assets/icons/home-industry-banking.svg?raw';
import industryTravel from '../../assets/icons/home-industry-travel.svg?raw';
import industryMediaNetwork from '../../assets/icons/home-industry-media-network.svg?raw';
import industrySaas from '../../assets/icons/home-industry-saas.svg?raw';
import tabCampaignManagement from '../../assets/icons/home-tab-campaign-management.svg?raw';
import illoCampaignManagement from '../../assets/home/group-1000005619-1-1.svg';
import subCampaignManagement1 from '../../assets/icons/home-sub-campaign-management-1.svg?raw';
import subCampaignManagement2 from '../../assets/icons/home-sub-campaign-management-2.svg?raw';
import subCampaignManagement3 from '../../assets/icons/home-sub-campaign-management-3.svg?raw';
import tabMarketingAnalytics from '../../assets/icons/home-tab-marketing-analytics.svg?raw';
import illoMarketingAnalytics from '../../assets/home/group-1000005840-1.svg';
import subMarketingAnalytics1 from '../../assets/icons/home-sub-marketing-analytics-1.svg?raw';
import subMarketingAnalytics2 from '../../assets/icons/home-sub-marketing-analytics-2.svg?raw';
import subMarketingAnalytics3 from '../../assets/icons/home-sub-marketing-analytics-3.svg?raw';
import tabAutomatedPayout from '../../assets/icons/home-tab-automated-payout.svg?raw';
import illoAutomatedPayout from '../../assets/home/group-1000005851.svg';
import subAutomatedPayout1 from '../../assets/icons/home-sub-automated-payout-1.svg?raw';
import subAutomatedPayout2 from '../../assets/icons/home-sub-automated-payout-2.svg?raw';
import subAutomatedPayout3 from '../../assets/icons/home-sub-automated-payout-3.svg?raw';
import tabEasyAutomation from '../../assets/icons/home-tab-easy-automation.svg?raw';
import illoEasyAutomation from '../../assets/home/group-1000005647-1.svg';
import subEasyAutomation1 from '../../assets/icons/home-sub-easy-automation-1.svg?raw';
import subEasyAutomation2 from '../../assets/icons/home-sub-easy-automation-2.svg?raw';
import subEasyAutomation3 from '../../assets/icons/home-sub-easy-automation-3.svg?raw';
import tabFraudDetection from '../../assets/icons/home-tab-fraud-detection.svg?raw';
import illoFraudDetection from '../../assets/home/group-1000005630-1-1.svg';
import subFraudDetection1 from '../../assets/icons/home-sub-fraud-detection-1.svg?raw';
import subFraudDetection2 from '../../assets/icons/home-sub-fraud-detection-2.svg?raw';
import subFraudDetection3 from '../../assets/icons/home-sub-fraud-detection-3.svg?raw';

export const HOME_TITLE = 'Partner Marketing Platform for Performance-Driven Growth';

export const HERO = {
  eyebrow: 'Partner Marketing Platform',
  lead: 'One Platform-Multiple Solutions for',
  rotatingWords: [
    { text: 'Brands', color: '#FF507E' },
    { text: 'Ad Networks', color: '#356AFF' },
    { text: 'Ad Agencies', color: '#27DB94' },
  ],
  body: 'Trackier’s partner marketing platform streamlines your marketing efforts, offering detailed reports that provide a complete view of your campaign performance for smarter decision-making.',
  primaryCta: { label: 'Book a Demo', href: '/request-demo/' },
  secondaryCta: { label: 'Explore the Platform' },
  visual: { src: heroVisual, alt: 'Trackier dashboard with the Trackier fox mascot', width: 768, height: 526, priority: 'high' },
  // The SVG's intrinsic size: 1277×149 reserved the wrong aspect ratio and shifted on load (T078, CLS 0.092).
  decor: { src: heroDecor, alt: '', width: 496, height: 182 },
};

export const INDUSTRIES = {
  heading: 'Endless Opportunities to Scale, Manage & Optimize Your Performance Marketing',
  learnMoreArrow,
  foliage: { src: industriesFoliage, alt: '', width: 1515, height: 268 },
  cards: [
    { id: "ecommerce", title: "E-Commerce", body: "Expand your affiliate reach and efficiency with 700+ seamless integrations with media networks, traffic sources, and partner platforms.", href: "/ecommerce/", icon: industryEcommerce },
    { id: "fintech", title: "Fintech", body: "Secure your affiliate marketing campaigns from frauds - Identify channels, publishers, geos, and more to optimize user acquisition with click-level fraud reports.", href: "/fintech/", icon: industryFintech },
    { id: "banking", title: "Banking", body: "With real-time reporting, customize your dashboards as per priorities. Promote your banking services to audiences that show the highest conversion rates.", href: "/banking/", icon: industryBanking },
    { id: "travel", title: "Travel", body: "Increase bookings with easy campaign creation, prevent frauds, manage payouts, create coupon codes, and more with Trackier’s Affiliate Management Software.", href: "/travel/", icon: industryTravel },
    { id: "media-network", title: "Media & Network", body: "Create and manage campaigns, and onboard affiliates, partners, and publishers easily. Simplify your affiliate marketing with Trackier's Performance Marketing Software.", href: "/media-and-networks/", icon: industryMediaNetwork },
    { id: "saas", title: "SaaS", body: "Streamline subscription acquisition with efficient campaign tracking, flexible commission structures, and detailed performance reporting.", href: "/saas/", icon: industrySaas },
  ],
};

export const FEATURES = {
  heading: 'Elevate Partnerships, Amplify Performance',
  tabs: [
    {
      id: "campaign-management",
      label: "Campaign Management",
      icon: tabCampaignManagement,
      body: "Campaign management allows users to effortlessly manage, analyze and optimize their campaigns in a centralized platform. Quickly create and launch campaigns with pre-built templates and customizable options. Apply bulk actions, enabling unified status updates across multiple campaigns, and bulk targeting, allowing efficient application of targeting rules via CSV uploads.",
      items: [
        { title: "Campaign Wizards", body: "Streamline campaign setup with easy-to-use wizards and pre-built templates.", icon: subCampaignManagement1 },
        { title: "Allowed Traffic Channels", body: "Control traffic sources, ensuring targeted reach at minimal spend.", icon: subCampaignManagement2 },
        { title: "Bulk Targeting", body: "Apply changes to multiple campaigns simultaneously, saving time and resources.", icon: subCampaignManagement3 },
      ],
      image: { src: illoCampaignManagement, alt: '', width: 491, height: 421 },
    },
    {
      id: "marketing-analytics",
      label: "Marketing Analytics",
      icon: tabMarketingAnalytics,
      body: "Get a hold on real-time insights with a partner marketing software to assess partner performance, evaluate traffic quality, and adjust investments for maximum returns. Define specific KPIs, analyze historical data, and use advanced targeting features to build truly user-centric campaigns. Leverage detailed reports to identify trends, optimize future strategies, and continuously track campaign performance to enhance overall efficiency and ROI.",
      items: [
        { title: "Real-Time Tracking:", body: "Create tailored dashboards as per key parameters such as customer segments, location, device, etc.", icon: subMarketingAnalytics1 },
        { title: "Flexible Reporting:", body: "Customizable reports such as cohort analysis, global goal tracking, and CAP, as per your business requirements.", icon: subMarketingAnalytics2 },
        { title: "QR & Coupon Code Tracking:", body: "Generate unique coupons and smart link powered QR codes for secure partner campaigns.", icon: subMarketingAnalytics3 },
      ],
      image: { src: illoMarketingAnalytics, alt: '', width: 533, height: 442 },
    },
    {
      id: "automated-payout",
      label: "Automated Payout",
      icon: tabAutomatedPayout,
      body: "Streamline your payout process with Trackier’s automated invoicing system. Set up custom payout rules, seamlessly integrate with payment providers, and incentivize desired behaviors by setting smart payouts. Balance your spend with profits through a unified dashboard. Adjust strategies for improved financial efficiency. Ensure timely and accurate payouts to maintain partner satisfaction.",
      items: [
        { title: "Cost ETL:", body: "Identify the touchpoints that drain maximum resources and tweak them for better outcomes.", icon: subAutomatedPayout1 },
        { title: "Scaling Payouts:", body: "Incentivize publisher campaigns with a customized payout model that rewards top performers.", icon: subAutomatedPayout2 },
        { title: "Delegated Payment Processing:", body: "Ensure compliance with tax regulations, mitigate delays and delegate payments seamlessly.", icon: subAutomatedPayout3 },
      ],
      image: { src: illoAutomatedPayout, alt: '', width: 526, height: 373 },
    },
    {
      id: "easy-automation",
      label: "Easy Automation",
      icon: tabEasyAutomation,
      body: "Streamline your marketing operations with seamless integrations that connect all your essential tools in one place. Optimize traffic distribution with intelligent link management, ensuring users reach the most relevant offers. Automate billing processes for accuracy and efficiency, saving valuable time. Implement smarter workflows and drive better results with effortless automation.",
      items: [
        { title: "Automated Workflows:", body: "Create complex workflows for targeted automation and schedule actions for optimal delivery.", icon: subEasyAutomation1 },
        { title: "Smart Links & Deep Links:", body: "Create dynamic links that personalize the user experience and drive enhanced engagement.", icon: subEasyAutomation2 },
        { title: "Offer Checker & Link Test Tools:", body: "Ensure campaigns are running smoothly with tools that validate offers and test links for optimal performance.", icon: subEasyAutomation3 },
      ],
      image: { src: illoEasyAutomation, alt: '', width: 423, height: 395 },
    },
    {
      id: "fraud-detection",
      label: "Fraud Detection",
      icon: tabFraudDetection,
      body: "Gain end-to-end protection across the entire marketing funnel with our cutting-edge anti-fraud tool, meticulously designed to proactively identify and block a wide range of fraudulent activities. Using advanced AI-powered algorithms, we detect and prevent threats like click fraud, geo-fraud, and invalid traffic, ensuring your ads effectively reach real and authentic audiences.",
      items: [
        { title: "Protect Your Budget:", body: "Detect and filter out invalid clicks, bot traffic, and fraudulent sources in real-time.", icon: subFraudDetection1 },
        { title: "Validate Your Traffic:", body: "Set up multiple fraud rules customized for each campaign and partner.", icon: subFraudDetection2 },
        { title: "Industry Leading Protection:", body: "State-of-the-art fraud detection technology trusted by top brands worldwide.", icon: subFraudDetection3 },
      ],
      image: { src: illoFraudDetection, alt: '', width: 491, height: 402 },
    },
  ],
};

export const AI_BAND = {
  lead: 'Now Inside Your',
  strong: 'AI Assistant',
  body: 'Connect Claude, ChatGPT or Gemini to your panel and get campaign insights the moment you need them. Just type a question about clicks, conversions, payouts or anything else, and receive an answer from your live data in seconds.',
  cta: { label: 'Discover Trackier MCP', href: 'https://trackier.com/trackier-mcp/' },
  sparkle: aiSparkle,
};

export const ACCOLADES = {
  heading: 'Accolades & Appreciations',
  grass: { src: accoladesGrass, alt: '', width: 1191, height: 179 },
};

export const CTA = {
  lead: 'Curious to See',
  strong: 'How Trackier Performs?',
  badges: [
    { src: ctaBadge2, alt: 'G2 Easiest Setup 2024', width: 159, height: 180 },
    { src: ctaBadge3, alt: 'G2 Best Est. ROI 2024', width: 159, height: 180 },
    { src: ctaBadge4, alt: 'G2 Fastest Implementation 2024', width: 162, height: 180 },
    { src: ctaBadge1, alt: 'G2 High Performer 2024', width: 161, height: 180 },
  ],
  visual: { src: ctaVisual, alt: '', width: 689, height: 299 },
  cta: { label: 'Book a Demo', href: '/request-demo/' },
};

export const FAQ_HEADING = 'Frequently Asked, Clearly Answered';

