// Generates specs/…/reference/section-map.json (T032, contracts/visual-verification.md).
// The MAP below is the hand-reviewed part: inventory `data-section` ids (page-inventory §3, in order) grouped against
// reference computed.json `sections[]` indices. Each entry pairs ONE OR MORE inventory ids (recreation heights summed)
// with ONE OR MORE reference indices (reference heights summed) — the reference often wraps several inventory sections
// in one Elementor container. The script fills in summed reference heights for every width and cross-checks the
// expected heading of each entry at every width, so a re-measurement that shifts indices fails loudly.
// Usage: node scripts/build-section-map.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { PAGES, REFERENCE_DIR, SECTION_MAP, WIDTHS } from './visual/config.mjs';
import { normText } from './visual/measure.mjs';

// `expect`: start of the reference section heading at that index (null = heading-less section). Reviewed by hand
// against reference/screenshots/<page>@1440.png and @375.png on 2026-12-20.
const MAP = {
  home: [
    { ids: ['home.hero'], ref: [0], expect: ['One Platform-Multiple Solutions'] },
    { ids: ['home.logos'], ref: [1], expect: [null] },
    { ids: ['home.industries'], ref: [2], expect: ['Endless Opportunities'] },
    { ids: ['home.features'], ref: [3, 4], expect: ['Elevate Partnerships', 'Campaign Management'], note: 'Heading section + tabs section' },
    { ids: ['home.ai'], ref: [5], expect: ['Now Inside Your AI Assistant'] },
    { ids: ['home.accolades'], ref: [6], expect: ['Accolades & Appreciations'] },
    { ids: ['home.cta'], ref: [7], expect: ['Curious to See'] },
    { ids: ['home.faq'], ref: [8], expect: ['Frequently Asked, Clearly Answered'] },
  ],
  'performance-marketing-software': [
    { ids: ['performance.hero'], ref: [0], expect: ['From Ideas to Outcomes'] },
    {
      ids: ['performance.logos', 'performance.value'],
      ref: [1],
      expect: ['Faster Time-to-Launch'],
      note: 'One reference container holds the logo strip and the value-strip heading',
    },
    { ids: ['performance.tabs'], ref: [2], expect: [null], note: 'Nested tabs; its intro line is a paragraph, not a heading' },
    { ids: ['performance.testimonials'], ref: [3], expect: ['See How Leading Brands'] },
    { ids: ['performance.features'], ref: [4], expect: ['All-in-One Performance Marketing'] },
    {
      ids: ['performance.solutions'],
      ref: [5],
      expect: [null],
      headingAnyOf: true,
      note: 'The 4 solution rows are a blue slide carousel on the reference (heading = active slide, varies by capture)',
    },
    { ids: ['performance.integrations'], ref: [6], expect: ['Work With Tools You Know'] },
    { ids: ['performance.cta'], ref: [7], expect: ['Tap Every User Attribution'] },
  ],
  'affiliate-tracking-software': [
    { ids: ['affiliate-tracking.hero'], ref: [0], expect: ['Affiliate Tracking Software for Full-Funnel'] },
    {
      ids: ['affiliate-tracking.tracking'],
      ref: [1, 2],
      expect: ['Your Affiliate Tracking Tool', 'Flexible Affiliate Link Software'],
      note: 'H2 section + the 5 H3 blocks section',
    },
    { ids: ['affiliate-tracking.partners'], ref: [3], expect: ['Smarter Partner Management'] },
    { ids: ['affiliate-tracking.customers'], ref: [4], expect: ['Fast growing companies'] },
    { ids: ['affiliate-tracking.cta'], ref: [5], expect: ['Combine your mobile and web'] },
    { ids: ['affiliate-tracking.faq'], ref: [6], expect: ['Frequently Asked Questions'] },
  ],
  'affiliate-marketing-platform': [
    { ids: ['affiliate-platform.hero'], ref: [0], expect: ['All-in-one Affiliate Marketing Platform'] },
    {
      ids: ['affiliate-platform.intro', 'affiliate-platform.use-cases', 'affiliate-platform.key-features'],
      ref: [1],
      expect: ['Affiliate Marketing Platform Software'],
      note: 'One reference container: intro, 6 use cases + CTA card, 5 key-feature blocks',
    },
    {
      ids: ['affiliate-platform.whitepaper', 'affiliate-platform.audience'],
      ref: [2],
      expect: ['Explore Affiliate Marketing Whitepapers'],
      note: 'Whitepaper promo and the navy "Built for Marketing and Partnership Teams" band share a container',
    },
    { ids: ['affiliate-platform.faq'], ref: [3], expect: ['Frequently Asked, Clearly Answered'] },
  ],
  pricing: [
    { ids: ['pricing.hero'], ref: [0], expect: ['Your Goals. Your Growth.'], note: 'Centred hero with the two-step quote card inside' },
    { ids: ['pricing.trial'], ref: [1], expect: ['Track the First 10,000'] },
    { ids: ['pricing.features'], ref: [2, 3], expect: ['Turn Clicks Into Conversions', 'Improved Conversions'], note: 'Heading section + 12 icon boxes' },
    { ids: ['pricing.faq'], ref: [4], expect: ['Frequently Asked, Clearly Answered'] },
    { ids: ['pricing.cta'], ref: [5], expect: ['Still Comparing?'] },
  ],
  'about-us': [
    { ids: ['about.hero'], ref: [0], expect: ['Shaping the Future of'] },
    { ids: ['about.story'], ref: [1], expect: ['Our Story'] },
    { ids: ['about.numbers'], ref: [2], expect: ['Trackier By the Numbers'] },
    { ids: ['about.culture'], ref: [3], expect: ['Growing Better Together'] },
    { ids: ['about.innovation'], ref: [4], expect: ['Our Commitment to Innovation'] },
    { ids: ['about.timeline'], ref: [5], expect: ['Our Journey: Key Milestones'] },
    { ids: ['about.why'], ref: [6], expect: ['Why Choose Trackier?'] },
    { ids: ['about.join'], ref: [7], expect: ['Join Us'] },
  ],
  'request-demo': [
    { ids: ['request-demo.hero'], ref: [0], expect: ['Embrace new opportunities'], note: 'Intro, G2 block and the demo form' },
    { ids: ['request-demo.logos'], ref: [1], expect: [null] },
    { ids: ['request-demo.testimonials'], ref: [2], expect: ['Testimonials'] },
  ],
};

const computed = JSON.parse(readFileSync(path.join(REFERENCE_DIR, 'measurements/computed.json'), 'utf8'));
const problems = [];
const out = {
  generatedBy: 'scripts/build-section-map.mjs',
  reviewed: '2026-12-20 (by hand against reference/screenshots @1440 and @375)',
  semantics:
    'Each entry compares the SUM of recreation [data-section] heights for `ids` with the SUM of reference sections[] heights for `ref`. ' +
    '`inventory` is the canonical, ordered list of data-section ids per page. Header and footer are outside sections[] and are checked separately (gate G2).',
  pages: {},
};

for (const [page, entries] of Object.entries(MAP)) {
  if (!PAGES[page]) problems.push(`unknown page ${page}`);
  const mapped = new Set(entries.flatMap((e) => e.ref));
  const pageOut = { route: PAGES[page], inventory: entries.flatMap((e) => e.ids), entries: [], ignored: [] };
  for (const w of WIDTHS) {
    const ref = computed[`${page}@${w}`];
    if (!ref) {
      problems.push(`${page}@${w}: missing in computed.json`);
      continue;
    }
    ref.sections.forEach((s, i) => {
      if (!mapped.has(i) && !pageOut.ignored.some((g) => g.index === i)) problems.push(`${page}@${w}: reference section ${i} unmapped`);
    });
  }
  for (const e of entries) {
    const widths = {};
    for (const w of WIDTHS) {
      const ref = computed[`${page}@${w}`];
      if (!ref) continue;
      const secs = e.ref.map((i) => ref.sections[i]);
      if (secs.some((s) => !s)) {
        problems.push(`${page}@${w}: index out of range in ${e.ids.join('+')}`);
        continue;
      }
      secs.forEach((s, k) => {
        const want = e.expect[k];
        const got = s.heading ?? null;
        if (e.headingAnyOf) return;
        if (want === null ? got !== null : !normText(got ?? '').startsWith(normText(want))) {
          problems.push(`${page}@${w} [${e.ref[k]}]: expected heading "${want}", found "${got}"`);
        }
      });
      widths[w] = { refH: secs.reduce((sum, s) => sum + s.h, 0), refY: secs[0].y, headings: secs.map((s) => s.heading ?? null) };
    }
    pageOut.entries.push({ ids: e.ids, ref: e.ref, ...(e.note ? { note: e.note } : {}), widths });
  }
  out.pages[page] = pageOut;
}

for (const page of Object.keys(PAGES)) if (!MAP[page]) problems.push(`page ${page} has no map`);

if (problems.length) {
  console.error(`section-map: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
writeFileSync(SECTION_MAP, `${JSON.stringify(out, null, 1)}\n`);
const ids = Object.values(out.pages).reduce((n, p) => n + p.inventory.length, 0);
console.log(`section-map.json written: ${Object.keys(out.pages).length} pages × ${WIDTHS.length} widths, ${ids} inventory ids, 0 unmapped reference sections`);
