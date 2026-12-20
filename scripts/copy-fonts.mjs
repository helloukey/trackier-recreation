// Copies the self-hosted Figtree variable font (SIL OFL 1.1) from @fontsource-variable/figtree into public/fonts,
// giving it a stable URL that index.html can preload (research R4, spec FR-044). Runs before dev and build.
import { copyFileSync, mkdirSync } from 'node:fs';
const src = 'node_modules/@fontsource-variable/figtree';
mkdirSync('public/fonts', { recursive: true });
for (const f of ['figtree-latin-wght-normal.woff2', 'figtree-latin-ext-wght-normal.woff2']) copyFileSync(`${src}/files/${f}`, `public/fonts/${f}`);
copyFileSync(`${src}/LICENSE`, 'public/fonts/OFL-LICENSE.txt');
