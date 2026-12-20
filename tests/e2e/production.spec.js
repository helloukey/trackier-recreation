// Quickstart V16 (robots + notice) and the deployed-site basics. Runs only when BASE_URL points at a deployment.
import { expect, test } from '@playwright/test';

const ROUTES = ['/', '/performance-marketing-software/', '/affiliate-tracking-software/', '/affiliate-marketing-platform/', '/pricing/', '/about-us/', '/request-demo/'];

test.describe('production (BASE_URL)', () => {
  test.skip(!process.env.BASE_URL, 'Set BASE_URL to a deployed site to run these checks');

  for (const route of ROUTES) {
    test(`${route}: 200 on direct load, X-Robots-Tag + meta noindex, footer recreation notice`, async ({ page, request, browserName }) => {
      test.skip(browserName !== 'chromium', 'Checked once, in Chrome');
      const res = await request.get(route);
      expect(res.status()).toBe(200);
      expect(res.headers()['x-robots-tag']).toContain('noindex');
      await page.goto(route);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      await expect(page.locator('footer').getByText('Unofficial recreation for demonstration purposes. Not affiliated with Trackier.')).toBeVisible();
    });
  }
});
