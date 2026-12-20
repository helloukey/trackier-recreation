// T032 / SC-002 regression gate: every built page's [data-section] order and heights match the reference
// (section-map.json, |Δ| ≤ 5%) at the 4 reference widths, plus no horizontal overflow at 320 and 1920 px.
// Pages still on their route scaffold (no [data-section] yet) are skipped with a reason. Screenshots, pixel diffs and
// the heading/type/hover checks live in `npm run visual` (scripts/run-visual.mjs), which writes the reports.
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { contextOptions, OVERFLOW_WIDTHS, PAGES, SECTION_MAP, WIDTHS } from '../../scripts/visual/config.mjs';
import { measurePage } from '../../scripts/visual/measure.mjs';

const sectionMap = JSON.parse(readFileSync(SECTION_MAP, 'utf8'));

// Deviations justified in design-review.md (contracts/visual-verification.md allows "|Δ| ≤ 5% or a recorded justification").
const JUSTIFIED = {
  'request-demo@375:request-demo.testimonials': 'Reference capture: lazy photos and stars never rendered (empty photo slot); the recreation shows the real card content',
};

test.describe.configure({ mode: 'parallel' });

for (const [pageId, route] of Object.entries(PAGES)) {
  const pageMap = sectionMap.pages[pageId];

  for (const width of WIDTHS) {
    test(`${pageId}@${width}: sections in inventory order, heights within 5% of the reference`, async ({ browser }, testInfo) => {
      // By project name: mobile-chrome is Chromium too, and a duplicate run under full-matrix load was flaky (T075).
      test.skip(testInfo.project.name !== 'chromium', 'Reference geometry was measured in desktop Chrome');
      const context = await browser.newContext(contextOptions(width));
      const page = await context.newPage();
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const measured = await page.evaluate(measurePage);
      await context.close();
      test.skip(measured.sections.length === 0, `${route} is still a route scaffold (no [data-section] yet)`);

      expect(measured.sections.map((s) => s.id), 'data-section ids in inventory order').toEqual(pageMap.inventory);
      const byId = new Map(measured.sections.map((s) => [s.id, s.h]));
      const rows = pageMap.entries.map((e) => {
        const refH = e.widths[width].refH;
        const recH = e.ids.reduce((sum, id) => sum + byId.get(id), 0);
        return { section: e.ids.join('+'), refH, recH, deltaPct: +(((recH - refH) / refH) * 100).toFixed(1) };
      });
      const failing = rows.filter((r) => Math.abs(r.deltaPct) > 5 && !JUSTIFIED[`${pageId}@${width}:${r.section}`]);
      expect(failing, `sections outside ±5% at ${width}px`).toEqual([]);
    });
  }

  test(`${pageId}: no horizontal overflow at ${OVERFLOW_WIDTHS.join(' and ')} px`, async ({ browser }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium', 'Checked once, in desktop Chrome');
    for (const width of OVERFLOW_WIDTHS) {
      const context = await browser.newContext(contextOptions(width));
      const page = await context.newPage();
      await page.goto(route);
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth }));
      await context.close();
      expect(scrollWidth, `${route} @${width}`).toBe(innerWidth);
    }
  });
}
