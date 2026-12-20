// Phase 1 smoke test (tasks T004): the production build serves, routes resolve, robots noindex is set.
import { expect, test } from '@playwright/test';

test('home route renders with reference title and noindex', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Partner Marketing Platform for Performance-Driven Growth');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});

test('slash-less in-scope path redirects to canonical route', async ({ page }) => {
  await page.goto('/pricing');
  await expect(page).toHaveURL(/\/pricing\/$/);
});

test('unknown path renders the 404 page', async ({ page }) => {
  await page.goto('/no-such-page/');
  await expect(page).toHaveTitle(/Page not found/);
});
