// Shell gate G2 (T033): header and footer regions of `/` and `/pricing/` at 375, 768, 1280 and 1440 px.
// Crops the regions from the frozen reference screenshots (header: computed.json header box; footer: the last
// shell.json footer height of the document) and from a fresh recreation capture, then writes
//   visual-diff/shell/<page>@<w>-<region>.png   (reference on top, recreation below, for review by eye)
//   visual-diff/shell/report.json                 (heights, Δ%, pixel mismatch — mismatch is information only)
// Usage: node scripts/compare-shell.mjs   (needs `vite preview` on :4173: `npm run build && npm run preview`)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { DIFF_DIR, REFERENCE_DIR, WIDTHS } from './visual/config.mjs';
import { capturePage, launch } from './capture-recreation.mjs';

const OUT = path.join(DIFF_DIR, 'shell');
mkdirSync(OUT, { recursive: true });
const computed = JSON.parse(readFileSync(path.join(REFERENCE_DIR, 'measurements/computed.json'), 'utf8'));
const shell = JSON.parse(readFileSync(path.join(REFERENCE_DIR, 'measurements/shell.json'), 'utf8'));
// Reference footer height per width: Pricing has no gap above its footer, so docH − bottom of its last section is the
// footer itself. That equals shell.json's measured footer at 375/768/1440 exactly (asserted below) and gives 1280,
// which shell.json does not have (the 1280 footer is 24px taller than 1440: longer link labels wrap).
const footerH = (w) => {
  const p = computed[`pricing@${w}`];
  const last = p.sections.at(-1);
  return p.docH - (last.y + last.h);
};
for (const w of [375, 768, 1440]) {
  if (footerH(w) !== shell.footer[String(w)].footer.h) throw new Error(`footer height cross-check failed at ${w}: ${footerH(w)} vs ${shell.footer[String(w)].footer.h}`);
}

const crop = (png, y, h) => {
  const out = new PNG({ width: png.width, height: h });
  PNG.bitblt(png, out, 0, y, png.width, h, 0, 0);
  return out;
};

function stackAndDiff(ref, rec, file) {
  const width = Math.min(ref.width, rec.width);
  const h = Math.min(ref.height, rec.height);
  const a = crop(ref, 0, h);
  const b = crop(rec, 0, h);
  const diff = new PNG({ width, height: h });
  const mismatched = pixelmatch(a.data, b.data, diff.data, width, h, { threshold: 0.1 });
  const gap = 12;
  const stacked = new PNG({ width, height: ref.height + gap + rec.height });
  stacked.data.fill(0);
  for (let i = 0; i < stacked.data.length; i += 4) [stacked.data[i], stacked.data[i + 3]] = [255, 255]; // red separator
  PNG.bitblt(ref, stacked, 0, 0, width, ref.height, 0, 0);
  PNG.bitblt(rec, stacked, 0, 0, width, rec.height, 0, ref.height + gap);
  writeFileSync(file, PNG.sync.write(stacked));
  writeFileSync(file.replace(/\.png$/, '-diff.png'), PNG.sync.write(diff));
  return +((mismatched / (width * h)) * 100).toFixed(2);
}

const browser = await launch();
const results = [];
for (const pageId of ['home', 'pricing']) {
  for (const w of WIDTHS) {
    const capture = await capturePage(browser, pageId, w);
    const recPng = PNG.sync.read(readFileSync(path.join(DIFF_DIR, `${pageId}@${w}`, 'recreation.png')));
    const refPng = PNG.sync.read(readFileSync(path.join(REFERENCE_DIR, `screenshots/${pageId}@${w}.png`)));
    const ref = computed[`${pageId}@${w}`];

    // Recreation region boxes, read from the same document the screenshot was taken of.
    const { header, footer, notice } = capture.shellBoxes;
    const regions = {
      header: { ref: { y: 0, h: ref.header.h }, rec: header },
      footer: { ref: { y: ref.docH - footerH(w), h: footerH(w) }, rec: footer },
    };
    for (const [name, r] of Object.entries(regions)) {
      const file = path.join(OUT, `${pageId}@${w}-${name}.png`);
      const mismatchPct = stackAndDiff(crop(refPng, r.ref.y, r.ref.h), crop(recPng, r.rec.y, r.rec.h), file);
      // The recreation notice (FR-043, accepted deviation) is the one addition: compare the footer without it too.
      const extra = name === 'footer' && notice ? notice.bottom - notice.top : 0;
      const recH = r.rec.h - extra;
      const deltaPct = +(((recH - r.ref.h) / r.ref.h) * 100).toFixed(1);
      results.push({ page: pageId, width: w, region: name, refH: r.ref.h, recH: r.rec.h, ...(extra ? { noticeH: extra, recHWithoutNotice: recH } : {}), deltaPct, heightPass: Math.abs(deltaPct) <= 5, mismatchPct, image: path.relative(OUT, file) });
      console.log(`${Math.abs(deltaPct) <= 5 ? 'OK  ' : 'FAIL'} ${`${pageId}@${w}`.padEnd(14)} ${name.padEnd(7)} ref ${r.ref.h}px rec ${r.rec.h}px${extra ? ` (−${extra}px notice = ${recH}px)` : ''} Δ ${deltaPct}% · pixels ${mismatchPct}% (info)`);
    }
  }
}
await browser.close();
writeFileSync(path.join(OUT, 'report.json'), `${JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 1)}\n`);
