// Header navigation, verbatim from trackier.com (captured 2026-12-20). Menu contents with their inline icons live in
// navigationMenus.js, loaded lazily with the menu panels (keeps ~22 KB gzip of SVG markup out of the main chunk).

/** Top-level header items in reference order. `menu` keys select the panel (MegaMenu / DropdownMenu). */
export const TOP_NAV = [
  { label: 'Platform', menu: 'platform' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', menu: 'resources' },
  { label: 'Why Trackier', menu: 'why-trackier' },
];

/** Header CTAs (hidden at ≤1024px, as on the reference). */
export const HEADER_CTAS = {
  requestDemo: { label: 'Request Demo', href: '/request-demo' },
  freeTrial: { label: 'Free Trial', href: '/free-trial' },
};
