// Route-chunk preloading on link hover/focus (vercel-react-best-practices: bundle-preload). Mirrors App.jsx lazy routes.
const LOADERS = {
  '/performance-marketing-software/': () => import('../pages/PerformanceMarketingPage.jsx'),
  '/affiliate-tracking-software/': () => import('../pages/AffiliateTrackingPage.jsx'),
  '/affiliate-marketing-platform/': () => import('../pages/AffiliatePlatformPage.jsx'),
  '/pricing/': () => import('../pages/PricingPage.jsx'),
  '/about-us/': () => import('../pages/AboutPage.jsx'),
  '/request-demo/': () => import('../pages/RequestDemoPage.jsx'),
};
const started = new Set();
export function preloadRoute(path) {
  const key = path.split(/[?#]/)[0];
  if (started.has(key) || !LOADERS[key]) return;
  started.add(key);
  LOADERS[key]().catch(() => started.delete(key));
}
export const ROUTE_LOADERS = LOADERS;
