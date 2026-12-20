// T055 / US2: the three product pages — sections in inventory order, nested tabs, FAQ, CTA destinations.
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const map = JSON.parse(readFileSync('specs/001-trackier-site-recreation/reference/section-map.json', 'utf8')).pages;
const PAGES = [
  ['/performance-marketing-software/', 'performance-marketing-software'],
  ['/affiliate-tracking-software/', 'affiliate-tracking-software'],
  ['/affiliate-marketing-platform/', 'affiliate-marketing-platform'],
];

for (const [route, key] of PAGES) {
  test(`${route}: sections in inventory order; Request Demo → /request-demo/; Free Trial → trackier.com`, async ({ page }) => {
    await page.goto(route);
    // Code-split pages: wait for the route's content before reading it (slower over a real network).
    await expect(page.locator('main [data-section]').first()).toBeVisible();
    expect(await page.locator('main [data-section]').evaluateAll((els) => els.map((e) => e.dataset.section))).toEqual(map[key].inventory);
    const hero = page.locator('main [data-section$=".hero"]');
    await expect(hero.getByRole('link', { name: 'Request Demo' })).toHaveAttribute('href', '/request-demo/');
    await expect(hero.getByRole('link', { name: /^Free Trial/ })).toHaveAttribute('href', 'https://trackier.com/free-trial/');
  });
}

test.describe('Performance nested tabs (1440)', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('each tab shows its own dashboard; arrow keys move', async ({ page }) => {
    await page.goto('/performance-marketing-software/');
    const tabs = page.locator('[data-section="performance.tabs"] [role="tab"]');
    await expect(tabs).toHaveCount(5);
    await tabs.nth(3).click();
    await expect(page.getByRole('tabpanel').getByRole('img', { name: 'Fraud shields dashboard' })).toBeVisible();
    await page.keyboard.press('ArrowDown');
    await expect(tabs.nth(4)).toHaveAttribute('aria-selected', 'true');
  });
});

test('FAQ toggles on the product pages', async ({ page }) => {
  for (const [route] of PAGES.slice(1)) {
    await page.goto(route);
    const triggers = page.locator('main [data-section$=".faq"] button[aria-expanded]');
    await expect(triggers.first()).toHaveAttribute('aria-expanded', 'true');
    await triggers.nth(1).click();
    await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'true');
  }
});
