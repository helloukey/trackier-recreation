// T032(b): re-validate the 28 reference screenshots (taken with captureBeyondViewport) against computed.json.
// Phase 1 saw that capture mode render text at mobile sizes on a desktop-width page. For each page@width this
// measures, in the PNG, the ink of the H1 and the first H2s inside their measured boxes and checks that the rendered
// glyph height fits the measured font size. Text drawn at a smaller (mobile) size fails both ratios.
// Usage: node scripts/validate-reference.mjs [--json out.json]
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import { PAGES, REFERENCE_DIR, WIDTHS } from './visual/config.mjs';

const computed = JSON.parse(readFileSync(path.join(REFERENCE_DIR, 'measurements/computed.json'), 'utf8'));
const results = [];

function inkProfile(png, box) {
  const { width, height, data } = png;
  const x0 = Math.max(0, box.x);
  const x1 = Math.min(width, box.x + box.w);
  const y0 = Math.max(0, box.y);
  const y1 = Math.min(height, box.y + box.h);
  const px = (x, y) => {
    const i = (y * width + x) * 4;
    return [data[i], data[i + 1], data[i + 2]];
  };
  // Background = most common colour on the box's border pixels.
  const counts = new Map();
  for (let x = x0; x < x1; x++) for (const y of [y0, y1 - 1]) counts.set(px(x, y).join(), (counts.get(px(x, y).join()) ?? 0) + 1);
  const bg = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number);
  const rows = [];
  for (let y = y0; y < y1; y++) {
    let n = 0;
    for (let x = x0; x < x1; x++) {
      const [r, g, b] = px(x, y);
      if (Math.abs(r - bg[0]) + Math.abs(g - bg[1]) + Math.abs(b - bg[2]) > 90) n++;
    }
    rows.push(n >= 2);
  }
  const first = rows.indexOf(true);
  if (first < 0) return null;
  let bandEnd = first;
  while (bandEnd < rows.length && rows[bandEnd]) bandEnd++;
  const last = rows.lastIndexOf(true);
  return { firstBand: bandEnd - first, extent: last - first + 1, boxH: y1 - y0 };
}

for (const page of Object.keys(PAGES)) {
  for (const w of WIDTHS) {
    const key = `${page}@${w}`;
    const ref = computed[key];
    const png = PNG.sync.read(readFileSync(path.join(REFERENCE_DIR, `screenshots/${key}.png`)));
    const heights = { png: png.height, docH: ref.docH, match: png.height === Math.min(ref.docH, 16000) };
    const sample = [...ref.headings.filter((h) => h.tag === 'h1').slice(0, 1), ...ref.headings.filter((h) => h.tag === 'h2').slice(0, 2)];
    const checks = sample.map((h) => {
      const size = parseFloat(h.size);
      const lh = parseFloat(h.lh) || size * 1.2;
      const prof = inkProfile(png, h);
      if (!prof) return { text: h.text.slice(0, 40), tag: h.tag, size, pass: false, reason: 'no ink found in box' };
      const lines = Math.max(1, Math.round(h.h / lh));
      // First ink band ≈ cap/ascender-to-descender height of one line: 0.6–1.15 × font size (lines may touch when
      // line-height is tight, so a band up to `lines × lh` is accepted). Ink extent should fill most of the box.
      const bandRatio = prof.firstBand / size;
      const fill = prof.extent / prof.boxH;
      const pass = bandRatio >= 0.6 && (bandRatio <= 1.15 || prof.firstBand <= lines * lh + 2) && fill >= 0.55;
      return { text: h.text.slice(0, 40), tag: h.tag, size, lines, firstBand: prof.firstBand, bandRatio: +bandRatio.toFixed(2), fill: +fill.toFixed(2), pass };
    });
    const pass = heights.match && checks.length > 0 && checks.every((c) => c.pass);
    results.push({ key, pass, heights, checks });
    console.log(`${pass ? 'OK  ' : 'FAIL'} ${key.padEnd(38)} png ${png.height} / docH ${ref.docH}  ${checks.map((c) => `${c.tag} ${c.size}px→band ${c.firstBand ?? '-'} (${c.bandRatio ?? '-'}) fill ${c.fill ?? '-'}`).join(' | ')}`);
  }
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} reference screenshots render headings at their measured size`);
const jsonArg = process.argv.indexOf('--json');
if (jsonArg > 0) writeFileSync(process.argv[jsonArg + 1], JSON.stringify({ ranAt: new Date().toISOString(), results }, null, 1));
process.exit(failed.length ? 1 : 0);
