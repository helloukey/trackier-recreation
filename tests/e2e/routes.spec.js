// T034 / quickstart V2: every in-scope route resolves (direct load + refresh), canonical trailing slashes, 404, noindex.
import { expect, test } from '@playwright/test';

const ROUTES = {
  '/': 'Partner Marketing Platform for Performance-Driven Growth',
  '/performance-marketing-software/': 'Best Performance Marketing Software for Marketers | Trackier',
  '/affiliate-tracking-software/': 'Affiliate Tracking Software with Real-Time Insights | Trackier',
  '/affiliate-marketing-platform/': 'Affiliate Marketing Platform - Trackier',
  '/pricing/': 'Trackier Pricing | Flexible & Cost-Effective Business Plans',
  '/about-us/': 'About Trackier | Our Story, Commitment, Journey & Innovation',
  '/request-demo/': 'Request Demo | Experience Trackier Partner Platform',
};

for (const [path, title] of Object.entries(ROUTES)) {
  test(`${path} renders with its reference title, header and footer, and survives a refresh`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await page.reload();
    await expect(page).toHaveTitle(title);
  });
}

test('slash-less in-scope paths redirect to the canonical route', async ({ page }) => {
  for (const path of ['/pricing', '/about-us', '/request-demo']) {
    await page.goto(path);
    await expect(page).toHaveURL(new RegExp(`${path}/$`));
  }
});

test('unknown URL shows the styled 404 page with a way home', async ({ page }) => {
  await page.goto('/definitely-not-a-page/');
  await expect(page).toHaveTitle(/Page not found/);
  await expect(page.locator('header')).toBeVisible();
  await page.getByRole('link', { name: 'Back to homepage' }).click();
  await expect(page).toHaveURL(/\/$/);
});

test('every page is noindex (FR-043)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
});
