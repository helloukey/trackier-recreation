// Recreation capture (T032), the procedure of contracts/visual-verification.md ported from research/tools/capture.mjs
// to Playwright (installed Google Chrome), run against `vite preview` (:4173).
// Writes visual-diff/<page>@<width>/{recreation.png, capture.json}. compare-screenshots.mjs turns these into reports.
// Screenshot method (T032a): after the scroll pass the viewport is resized to the full document height and a normal
// viewport screenshot is taken — NOT captureBeyondViewport / fullPage, which rendered text at the wrong sizes in Phase 1.
// Usage: node scripts/capture-recreation.mjs --page <id>|--all [--width <w>]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { BASE_URL, DIFF_DIR, HOVER_PROPS, HOVER_TARGETS, OVERFLOW_WIDTHS, PAGES, REFERENCE_DIR, WIDTHS, contextOptions } from './visual/config.mjs';
import { measurePage } from './visual/measure.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function parseArgs(argv) {
  const get = (flag) => {
    const i = argv.indexOf(flag);
    return i >= 0 ? argv[i + 1] : undefined;
  };
  const all = argv.includes('--all');
  const page = get('--page');
  const width = get('--width');
  if (!all && !page) throw new Error('Pass --page <id> or --all. Page ids: ' + Object.keys(PAGES).join(', '));
  if (page && !PAGES[page]) throw new Error(`Unknown page "${page}". Page ids: ${Object.keys(PAGES).join(', ')}`);
  const widths = width ? [Number(width)] : WIDTHS;
  if (widths.some((w) => !WIDTHS.includes(w))) throw new Error(`--width must be one of ${WIDTHS.join(', ')}`);
  return { pages: all ? Object.keys(PAGES) : [page], widths };
}

/** Contract steps 1–3 and 5: load, mouse move, wheel-scroll the whole page, back to top, wait. */
async function loadAndSettle(page, url) {
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  for (let i = 0; i < 4; i++) await page.mouse.move(100 + i * 40, 300 + i * 20);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total + 800; y += 500) {
    await page.mouse.wheel(0, 500);
    await sleep(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1500);
}

const HOVER_STATES = JSON.parse(readFileSync(path.join(REFERENCE_DIR, 'measurements/states.json'), 'utf8')).hover;

/** Hover checks for the states.json entries recorded on this route (desktop width only, as measured). */
async function hoverChecks(page, route) {
  const out = [];
  for (const [key, ref] of Object.entries(HOVER_STATES)) {
    if (ref.page !== route) continue;
    const target = HOVER_TARGETS[key];
    const loc = page.locator(target.selector).nth(target.index);
    if (!(await loc.count()) || !(await loc.isVisible())) {
      out.push({ key, status: 'pending', detail: `recreation element not built yet (${target.selector})` });
      continue;
    }
    const read = () =>
      loc.evaluate((el, props) => {
        const s = getComputedStyle(el);
        return { ...Object.fromEntries(Object.values(props).map((p) => [p, s[p]])), borderTopWidth: s.borderTopWidth };
      }, HOVER_PROPS);
    await page.mouse.move(1, 1);
    await sleep(100);
    const before = await read();
    await loc.hover();
    await sleep(700); // longest measured transition is 0.4s (header buttons)
    const after = await read();
    const mismatches = [];
    const changed = target.expect ?? ref.changed ?? {};
    for (const [refProp, cssProp] of Object.entries(HOVER_PROPS)) {
      // A border colour on a 0px border is invisible on both sites.
      if (cssProp === 'borderTopColor' && after.borderTopWidth === '0px') continue;
      if (changed[refProp]) {
        if (after[cssProp] !== changed[refProp].to) mismatches.push({ prop: cssProp, expected: changed[refProp].to, actual: after[cssProp] });
      } else if (after[cssProp] !== before[cssProp]) {
        // No recorded change on the reference → the recreation must not change either (FR-025).
        mismatches.push({ prop: cssProp, expected: `unchanged (${before[cssProp]})`, actual: after[cssProp] });
      }
    }
    // A transparent reference fill (Elementor animates bg alpha 0 → 0) equals any transparent recreation fill.
    const filtered = mismatches.filter((m) => !(m.prop === 'backgroundColor' && /rgba\(.*, 0\)$/.test(m.expected) && /rgba\(.*, 0\)$|^transparent$/.test(m.actual)));
    out.push({ key, status: filtered.length ? 'fail' : 'pass', mismatches: filtered });
    await page.mouse.move(1, 1);
  }
  return out;
}

export async function capturePage(browser, pageId, width) {
  const route = PAGES[pageId];
  const dir = path.join(DIFF_DIR, `${pageId}@${width}`);
  mkdirSync(dir, { recursive: true });
  const context = await browser.newContext(contextOptions(width));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await loadAndSettle(page, BASE_URL + route);

  const measured = await page.evaluate(measurePage);
  const hover = width === 1440 ? await hoverChecks(page, route) : [];
  if (hover.length) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.mouse.move(1, 1);
    await sleep(500);
  }
  // Fixed elements (the chat button) stay where they sit in the first viewport, as in the reference's full-page
  // capture; otherwise the tall viewport would move them to the bottom of the page.
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('body *')) {
      if (getComputedStyle(el).position !== 'fixed' || el.closest('dialog')) continue;
      const r = el.getBoundingClientRect();
      Object.assign(el.style, { position: 'absolute', top: `${r.top + scrollY}px`, left: `${r.left}px`, right: 'auto', bottom: 'auto' });
    }
  });
  // Full-height-viewport screenshot (T032a). Record any section whose height follows the viewport (vh units).
  const before = await page.evaluate(measurePage);
  await page.setViewportSize({ width, height: before.docH });
  await sleep(800);
  const after = await page.evaluate(measurePage);
  const vhSections = after.sections.filter((s) => Math.abs(s.h - (before.sections.find((b) => b.id === s.id)?.h ?? s.h)) > 1).map((s) => s.id);
  const shellBoxes = await page.evaluate(() => {
    const box = (sel) => {
      const r = document.querySelector(sel)?.getBoundingClientRect();
      return r ? { y: Math.round(r.top + scrollY), h: Math.round(r.height) } : null;
    };
    // The recreation notice line (FR-043): its own box, bottom padding included (the footer's padding is the reference's).
    const notice = document.querySelector('[data-recreation-notice]')?.getBoundingClientRect();
    return {
      header: box('body header'),
      footer: box('body footer'),
      notice: notice ? { top: Math.round(notice.top + scrollY), bottom: Math.round(notice.bottom + scrollY) } : null,
    };
  });
  await page.screenshot({ path: path.join(dir, 'recreation.png') });
  await context.close();

  const capture = { page: pageId, route, width, capturedAt: new Date().toISOString(), baseUrl: BASE_URL, measured, vhSections, shellBoxes, hover, errors };
  writeFileSync(path.join(dir, 'capture.json'), `${JSON.stringify(capture, null, 1)}\n`);
  return capture;
}

/** scrollWidth === innerWidth at 320 and 1920 px (contract: no horizontal overflow). */
export async function overflowCheck(browser, pageId) {
  const results = {};
  for (const width of OVERFLOW_WIDTHS) {
    const context = await browser.newContext(contextOptions(width));
    const page = await context.newPage();
    await page.goto(BASE_URL + PAGES[pageId], { waitUntil: 'load' });
    await sleep(300);
    results[width] = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth }));
    results[width].pass = results[width].scrollWidth === results[width].innerWidth;
    await context.close();
  }
  return results;
}

export async function launch() {
  return chromium.launch({ channel: 'chrome', args: ['--hide-scrollbars'] });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { pages, widths } = parseArgs(process.argv.slice(2));
  const browser = await launch();
  for (const p of pages) {
    for (const w of widths) {
      const c = await capturePage(browser, p, w);
      console.log(`captured ${p}@${w}: ${c.measured.sections.length} sections, docH ${c.measured.docH}`);
    }
  }
  await browser.close();
}
