// T010 / FR-045: download every in-scope reference image ONCE and record provenance.
// Sources: specs/…/research/page-images/<page>.json (complete lists from the raw HTML) + shell assets (footer logo/badges, mega-menu art).
// Output: src/assets/<area>/<file> + src/assets/asset-manifest.json. Re-running downloads nothing new.
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { basename } from 'node:path';

const IMAGES = 'specs/001-trackier-site-recreation/research/page-images';
const PAGES = {
  home: 'home',
  'performance-marketing-software': 'performance',
  'affiliate-tracking-software': 'affiliate-tracking',
  'affiliate-marketing-platform': 'affiliate-platform',
  pricing: 'pricing',
  'about-us': 'about',
  'request-demo': 'request-demo',
};
const UPLOADS = 'https://trackier.com/wp-content/uploads/';
// Shell assets found in the header/footer markup and the open mega-menu (research/tools/capture-shell.mjs).
const SHELL = [
  'https://trackier.com/wp-content/uploads/2025/11/trackier-logo.avif', // footer logo
  'https://trackier.com/wp-content/uploads/2024/12/Group-1000004465.webp', // CCPA Compliance
  'https://trackier.com/wp-content/uploads/2025/11/image-18-1.avif', // CCPA READY
  'https://trackier.com/wp-content/uploads/2025/11/image-2154-1.avif', // IAS
  'https://trackier.com/wp-content/uploads/2024/12/logo-shape.webp', // ISO
  'https://trackier.com/wp-content/uploads/2025/11/Group-2.avif', // GDPR
  'https://trackier.com/wp-content/uploads/2024/12/Group-1261154818.avif', // mega-menu "Best in Class" bear art (::before bg)
];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36';

const normalize = (u) => (u.startsWith('U:') ? UPLOADS + u.slice(2) : u.startsWith('/wp-content/') ? `https://trackier.com${u}` : u);

// url → set of areas using it
const usage = new Map();
for (const [page, area] of Object.entries(PAGES)) {
  // Complete image lists from the raw reference HTML (the text dumps collapse long image runs).
  const { images } = JSON.parse(readFileSync(`${IMAGES}/${page}.json`, 'utf8'));
  for (const { url: raw } of images) {
    const url = normalize(raw.trim());
    if (!url.startsWith(UPLOADS)) continue;
    if (!usage.has(url)) usage.set(url, new Set());
    usage.get(url).add(area);
  }
}
for (const url of SHELL) usage.set(url, new Set([...(usage.get(url) ?? []), 'shell']));

const manifestPath = 'src/assets/asset-manifest.json';
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : { capturedAt: '2026-12-20', assets: [] };
const byUrl = new Map(manifest.assets.map((a) => [a.originalUrl, a]));
const usedNames = new Set(manifest.assets.map((a) => a.file));

const sanitize = (name) => name.toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/-+/g, '-').replace(/^-|-(?=\.)/g, '');
let downloaded = 0;
let failed = [];
for (const [url, areas] of usage) {
  const usedOn = [...areas].sort();
  const area = usedOn.length > 1 || usedOn[0] === 'shell' ? 'shared' : usedOn[0];
  if (byUrl.has(url)) {
    byUrl.get(url).usedOn = usedOn;
    continue;
  }
  let file = `${area}/${sanitize(basename(new URL(url).pathname))}`;
  for (let i = 2; usedNames.has(file); i++) file = file.replace(/(\.[a-z0-9]+)$/, `-${i}$1`);
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) {
    failed.push(`${res.status} ${url}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  mkdirSync(`src/assets/${area}`, { recursive: true });
  writeFileSync(`src/assets/${file}`, buf);
  usedNames.add(file);
  const entry = { file, originalUrl: url, usedOn, bytes: buf.length, capturedAt: '2026-12-20' };
  manifest.assets.push(entry);
  byUrl.set(url, entry);
  downloaded++;
}
// Favicons (served from public/, recorded here for provenance).
for (const [f, url] of Object.entries(JSON.parse(readFileSync('src/assets/favicon-sources.json', 'utf8')).files)) {
  if (!byUrl.has(url)) manifest.assets.push({ file: `../../public/${f}`, originalUrl: url, usedOn: ['shell'], bytes: statSync(`public/${f}`).size, capturedAt: '2026-12-20' });
}
manifest.assets.sort((a, b) => a.file.localeCompare(b.file));
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`assets: ${manifest.assets.length} in manifest, ${downloaded} downloaded now, ${failed.length} failed`);
if (failed.length) {
  console.log(failed.join('\n'));
  process.exitCode = 1;
}
