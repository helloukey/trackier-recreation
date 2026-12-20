// `npm run visual -- --page <id> | --all [--width <w>] [--no-build]` (T032).
// Builds, serves the production build with `vite preview` on :4173 (reusing a running one), captures the recreation,
// checks overflow at 320/1920, compares against the frozen reference and prints one line per page@width.
// Outputs: specs/001-trackier-site-recreation/visual-diff/<page>@<width>/{recreation.png, diff.png, report.json}.
import { spawn, spawnSync } from 'node:child_process';
import { BASE_URL, ROOT } from './visual/config.mjs';
import { capturePage, launch, overflowCheck, parseArgs } from './capture-recreation.mjs';
import { comparePage, summarise } from './compare-screenshots.mjs';

const args = process.argv.slice(2);
const { pages, widths } = parseArgs(args);
const up = async () => {
  try {
    return (await fetch(BASE_URL)).ok;
  } catch {
    return false;
  }
};

let server = null;
if (!(await up())) {
  if (!args.includes('--no-build')) {
    const build = spawnSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'inherit' });
    if (build.status !== 0) process.exit(build.status ?? 1);
  }
  server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], { cwd: ROOT, stdio: 'ignore' });
  for (let i = 0; i < 60 && !(await up()); i++) await new Promise((r) => setTimeout(r, 250));
  if (!(await up())) {
    server.kill();
    throw new Error(`vite preview did not start on ${BASE_URL}`);
  }
} else {
  console.log(`Using the server already running on ${BASE_URL} (rebuild it yourself if the code changed).`);
}

const browser = await launch();
const reports = [];
try {
  for (const p of pages) {
    const overflow = await overflowCheck(browser, p);
    for (const w of widths) {
      await capturePage(browser, p, w);
      const r = comparePage(p, w, overflow);
      reports.push(r);
      console.log(summarise(r));
    }
  }
} finally {
  await browser.close();
  server?.kill();
}
const failed = reports.filter((r) => !r.pass).length;
console.log(`\n${reports.length - failed}/${reports.length} page@width reports pass (details: visual-diff/<page>@<width>/report.json)`);
process.exit(failed ? 1 : 0);
