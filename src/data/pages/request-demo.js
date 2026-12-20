// Request Demo page content (T060), verbatim from research/page-dumps/request-demo.txt (trackier.com, 2026-12-19/20).
import gRatings from '../../assets/request-demo/g-ratings1.webp';
import badge1 from '../../assets/shared/group-1000004504.webp';
import badge2 from '../../assets/shared/group-1000004505.webp';
import badge3 from '../../assets/shared/group-1000004506-1.webp';
import badge4 from '../../assets/shared/group-1000004507.webp';
import check from '../../assets/icons/demo-check.svg?raw';

export const REQUEST_DEMO_TITLE = 'Request Demo | Experience Trackier Partner Platform';

export const INTRO = {
  eyebrow: 'Book A Demo',
  title: ['Embrace new opportunities', 'and scale easily with the Best Performance Marketing Software.'],
  lead: 'Streamline partnership operations, leverage data-driven insights, and allocate resources strategically to maximize ROI.',
  benefits: ['Expert onboarding and world-class support for your growth.', 'Measure ROI and optimize your business strategy with Advanced Analytics.', 'Start now for free.'],
  check,
  closing: ['Take the first step toward smarter ', { text: 'affiliate management', href: 'https://trackier.com/' }, '—'],
  closingStrong: 'Request your demo now!',
  explore: 'Explore the Platform',
  rating: { src: gRatings, alt: 'G2 rating: 4.7 out of 5 stars', width: 124, height: 109 },
  badges: [
    { src: badge2, alt: 'G2 Easiest Setup Winter 2024', width: 159, height: 180 },
    { src: badge3, alt: 'G2 Best Est. ROI Winter 2024', width: 159, height: 180 },
    { src: badge4, alt: 'G2 Fastest Implementation Winter 2024', width: 162, height: 180 },
    { src: badge1, alt: 'G2 High Performer Asia Pacific Winter 2024', width: 161, height: 180 },
  ],
};

export const TESTIMONIALS = { tag: 'Testimonials', heading: 'What Our Clients Have to Say' };
