// Record intrinsic width/height of every manifest asset (needed by <Picture> to reserve space, FR-042).
// Loads each file through the Vite dev server in headless Chrome. Usage: node scripts/measure-assets.mjs [devUrl]
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const BASE = process.argv[2] ?? 'http://localhost:5173';
const path = 'src/assets/asset-manifest.json';
const manifest = JSON.parse(readFileSync(path, 'utf8'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=9351', `--user-data-dir=${process.env.TMPDIR || '/tmp'}/chrome-measure-assets`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch('http://127.0.0.1:9351/json/list')).json()).find((x) => x.type === 'page'); } catch { /* not ready */ } await sleep(250); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.navigate', { url: `${BASE}/robots.txt` }); await sleep(800);
const files = manifest.assets.filter((a) => !a.file.startsWith('../')).map((a) => a.file);
const res = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `Promise.all(${JSON.stringify(files)}.map(f=>new Promise(r=>{const i=new Image();i.onload=()=>r([f,i.naturalWidth,i.naturalHeight]);i.onerror=()=>r([f,0,0]);i.src='/src/assets/'+f})))` });
const dims = new Map(res.result.result.value.map(([f, w, h]) => [f, [w, h]]));
let missing = 0;
for (const a of manifest.assets) {
  const d = dims.get(a.file);
  if (!d) continue;
  if (!d[0]) { missing++; continue; }
  [a.width, a.height] = d;
}
writeFileSync(path, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`measured ${dims.size - missing}/${dims.size} assets${missing ? `, ${missing} failed to decode` : ''}`);
ws.close(); chrome.kill(); process.exit(0);
