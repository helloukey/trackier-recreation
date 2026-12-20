// T011 / FR-045: every file under src/assets has provenance, every manifest entry has a file,
// and no runtime code hotlinks the reference's uploads.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const manifest = JSON.parse(readFileSync('src/assets/asset-manifest.json', 'utf8'));
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const NON_ASSETS = new Set(['asset-manifest.json', 'favicon-sources.json']);
const errors = [];

const recorded = new Set(manifest.assets.map((a) => a.file));
for (const file of walk('src/assets')) {
  const rel = relative('src/assets', file);
  if (NON_ASSETS.has(rel) || rel.startsWith('icons/')) continue; // icons/: inline SVG markup extracted from the reference header (see icons/SOURCES.md)
  if (!recorded.has(rel)) errors.push(`no provenance: src/assets/${rel}`);
}
for (const a of manifest.assets) {
  if (!existsSync(join('src/assets', a.file))) errors.push(`missing file for manifest entry: ${a.file}`);
  if (!a.originalUrl?.startsWith('https://trackier.com/')) errors.push(`bad originalUrl: ${a.file}`);
}
for (const file of walk('src')) {
  if (!/\.(jsx?|css|mjs)$/.test(file)) continue;
  if (readFileSync(file, 'utf8').includes('trackier.com/wp-content')) errors.push(`hotlink to reference uploads in ${file}`);
}
if (errors.length) {
  console.error(`assets:check FAILED (${errors.length})\n${errors.join('\n')}`);
  process.exit(1);
}
console.log(`assets:check OK — ${manifest.assets.length} assets with provenance, no hotlinks`);
