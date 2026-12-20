// T074: link contract on every route (FR-010–FR-012), no "#"/javascript: hrefs, no console errors, no overflow.
import { expect, test } from '@playwright/test';

const ROUTES = ['/', '/performance-marketing-software/', '/affiliate-tracking-software/', '/affiliate-marketing-platform/', '/pricing/', '/about-us/', '/request-demo/'];
const IN_SCOPE = new Set(ROUTES);

for (const route of ROUTES) {
  test(`${route}: links follow the contract; no console errors; no overflow at 320/1920`, async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Checked once, in Chrome');
    // Loading every lazy image over a real network (BASE_URL runs) can exceed the default 30s on image-heavy pages.
    test.setTimeout(120_000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.goto(route);
    // Pages are code-split: wait for the route's own content before reading its links (slower over a real network).
    await expect(page.locator('main [data-section]').first()).toBeVisible();
    const links = await page.locator('a[href]').evaluateAll((as) => as.map((a) => ({ href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel') })));
    expect(links.length).toBeGreaterThan(20);
    for (const { href, target, rel } of links) {
      expect(href, 'no placeholder hrefs').not.toMatch(/^(#|javascript:|)$/);
      if (href.startsWith('/')) expect(IN_SCOPE.has(href) || href === '/' , `internal link ${href} must be an in-scope route`).toBe(true);
      if (target === '_blank') expect(rel ?? '').toContain('noopener');
      if (/^https:\/\/trackier\.com\//.test(href)) expect(target, `${href} stays in the same tab`).toBeNull();
    }
    // Quickstart V3: no broken images. Scroll through the page so lazy images load, then every <img> must have decoded.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
    });
    await page.waitForLoadState('networkidle');
    const broken = await page.locator('img').evaluateAll((imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
    expect(broken, 'broken images').toEqual([]);
    for (const width of [320, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    }
    expect(errors).toEqual([]);
  });
}
