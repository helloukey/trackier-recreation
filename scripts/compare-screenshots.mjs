// Comparison (T032, contracts/visual-verification.md): visual-diff/<page>@<w>/capture.json + recreation.png vs the
// frozen reference → diff.png (pixelmatch overlay) and report.json.
// Report: { mismatchPct, sections: [{ id, refH, recH, deltaPct, pass }], order, headings, type, hover, overflow, pass }.
// mismatchPct is information only (font substitution noise), never a pass/fail input.
// Usage: node scripts/compare-screenshots.mjs --page <id>|--all [--width <w>]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { DIFF_DIR, HEADING_LEVEL_EXCEPTIONS, REFERENCE_DIR, SECTION_MAP } from './visual/config.mjs';
import { normText } from './visual/measure.mjs';
import { parseArgs } from './capture-recreation.mjs';

const HEIGHT_TOLERANCE = 0.05; // SC-002: |Δ| ≤ 5%
const computed = JSON.parse(readFileSync(path.join(REFERENCE_DIR, 'measurements/computed.json'), 'utf8'));
const sectionMap = JSON.parse(readFileSync(SECTION_MAP, 'utf8'));

/** Pixel diff over the overlapping area (same width; heights may differ). */
function pixelDiff(refPng, recPng, outPath) {
  const width = Math.min(refPng.width, recPng.width);
  const height = Math.min(refPng.height, recPng.height);
  const crop = (png) => {
    if (png.width === width && png.height === height) return png.data;
    const out = Buffer.alloc(width * height * 4);
    for (let y = 0; y < height; y++) png.data.copy(out, y * width * 4, y * png.width * 4, y * png.width * 4 + width * 4);
    return out;
  };
  const diff = new PNG({ width, height });
  const mismatched = pixelmatch(crop(refPng), crop(recPng), diff.data, width, height, { threshold: 0.1, alpha: 0.3 });
  writeFileSync(outPath, PNG.sync.write(diff));
  return { mismatchPct: +((mismatched / (width * height)) * 100).toFixed(2), comparedHeight: height, refHeight: refPng.height, recHeight: recPng.height };
}

/** Section heights via section-map.json: summed recreation heights per entry vs summed reference heights. */
function sectionChecks(pageMap, width, measured) {
  const byId = new Map(measured.sections.map((s) => [s.id, s]));
  return pageMap.entries.map((e) => {
    const refH = e.widths[width]?.refH ?? null;
    const parts = e.ids.map((id) => byId.get(id));
    const missing = e.ids.filter((id, i) => !parts[i]);
    const recH = missing.length ? null : parts.reduce((sum, s) => sum + s.h, 0);
    const deltaPct = recH === null || !refH ? null : +(((recH - refH) / refH) * 100).toFixed(1);
    return { id: e.ids.join('+'), ref: e.ref, refH, recH, deltaPct, pass: deltaPct !== null && Math.abs(deltaPct) <= HEIGHT_TOLERANCE * 100, ...(missing.length ? { missing } : {}) };
  });
}

/** Section count and order: recreation data-section ids must equal the inventory list exactly. */
function orderCheck(pageMap, measured) {
  const actual = measured.sections.map((s) => s.id);
  return { expected: pageMap.inventory, actual, pass: JSON.stringify(actual) === JSON.stringify(pageMap.inventory) };
}

/** Heading text + level, and type (size/weight/line-height) of headings and paragraphs, vs computed.json. */
function headingAndTypeChecks(ref, measured) {
  const recHeadings = measured.headings.map((h) => ({ ...h, key: normText(h.text) }));
  const headings = ref.headings.map((h) => {
    const key = normText(h.text);
    const match = recHeadings.find((r) => r.key === key) ?? recHeadings.find((r) => key.length >= 20 && (r.key.startsWith(key) || key.startsWith(r.key)));
    if (!match) return { text: h.text, tag: h.tag, status: 'missing' };
    const excepted = HEADING_LEVEL_EXCEPTIONS.some((x) => x.ref === h.tag && x.rec === match.tag && x.texts.some((t) => normText(t) === key));
    const status = match.tag === h.tag ? 'ok' : excepted ? 'ok-exception' : 'level-mismatch';
    return { text: h.text, tag: h.tag, recTag: match.tag, status, ref: { size: h.size, weight: h.weight, lh: h.lh }, rec: { size: match.size, weight: match.weight, lh: match.lh } };
  });
  const typeOf = (list) =>
    list
      .filter((h) => h.rec)
      .map((h) => {
        const diffs = ['size', 'weight', 'lh'].filter((k) => h.ref[k] !== h.rec[k]);
        return { text: h.text, tag: h.tag, pass: diffs.length === 0, ...(diffs.length ? { diffs: Object.fromEntries(diffs.map((k) => [k, { ref: h.ref[k], rec: h.rec[k] }])) } : {}) };
      });
  const recParas = measured.paras.map((p) => ({ ...p, key: normText(p.text) }));
  const paras = ref.paras
    .map((p) => {
      const key = normText(p.text);
      const match = key.length >= 12 ? recParas.find((r) => r.key.startsWith(key.slice(0, 40)) || key.startsWith(r.key.slice(0, 40))) : null;
      return match ? { text: p.text, tag: 'p', ref: { size: p.size, weight: p.weight, lh: p.lh }, rec: { size: match.size, weight: match.weight, lh: match.lh } } : null;
    })
    .filter(Boolean);
  const type = [...typeOf(headings), ...typeOf(paras)];
  return {
    headings: {
      total: headings.length,
      ok: headings.filter((h) => h.status.startsWith('ok')).length,
      pass: headings.every((h) => h.status.startsWith('ok')),
      items: headings,
    },
    type: { compared: type.length, pass: type.length > 0 && type.every((t) => t.pass), items: type },
  };
}

export function comparePage(pageId, width, overflow) {
  const dir = path.join(DIFF_DIR, `${pageId}@${width}`);
  const capturePath = path.join(dir, 'capture.json');
  if (!existsSync(capturePath)) throw new Error(`No capture for ${pageId}@${width}; run capture-recreation.mjs first`);
  const capture = JSON.parse(readFileSync(capturePath, 'utf8'));
  const ref = computed[`${pageId}@${width}`];
  const pageMap = sectionMap.pages[pageId];

  const refPng = PNG.sync.read(readFileSync(path.join(REFERENCE_DIR, `screenshots/${pageId}@${width}.png`)));
  const recPng = PNG.sync.read(readFileSync(path.join(dir, 'recreation.png')));
  const pixels = pixelDiff(refPng, recPng, path.join(dir, 'diff.png'));

  const sections = sectionChecks(pageMap, width, capture.measured);
  const order = orderCheck(pageMap, capture.measured);
  const { headings, type } = headingAndTypeChecks(ref, capture.measured);
  const hover = { pass: capture.hover.every((h) => h.status !== 'fail'), items: capture.hover };

  const report = {
    page: pageId,
    width,
    generatedAt: new Date().toISOString(),
    mismatchPct: pixels.mismatchPct,
    pixels,
    docH: { ref: ref.docH, rec: capture.measured.docH, deltaPct: +(((capture.measured.docH - ref.docH) / ref.docH) * 100).toFixed(1) },
    sections,
    order,
    headings,
    type,
    hover,
    ...(overflow ? { overflow } : {}),
    vhSections: capture.vhSections,
    errors: capture.errors,
  };
  report.pass =
    sections.every((s) => s.pass) && order.pass && headings.pass && type.pass && hover.pass && capture.errors.length === 0 && (!overflow || Object.values(overflow).every((o) => o.pass));
  writeFileSync(path.join(dir, 'report.json'), `${JSON.stringify(report, null, 1)}\n`);
  return report;
}

export function summarise(r) {
  const secPass = r.sections.filter((s) => s.pass).length;
  return `${r.pass ? 'PASS' : 'FAIL'} ${`${r.page}@${r.width}`.padEnd(38)} sections ${secPass}/${r.sections.length} · order ${r.order.pass ? 'ok' : 'x'} · headings ${r.headings.ok}/${r.headings.total} · type ${r.type.items.filter((t) => t.pass).length}/${r.type.compared} · hover ${r.hover.pass ? 'ok' : 'x'} · pixels ${r.mismatchPct}% (info)`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { pages, widths } = parseArgs(process.argv.slice(2));
  for (const p of pages) for (const w of widths) console.log(summarise(comparePage(p, w)));
}
