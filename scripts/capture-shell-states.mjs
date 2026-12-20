// Capture the recreation's shell in the same states as research/tools/capture-shell.mjs captured the reference,
// and measure the same geometry. Usage: node scripts/capture-shell-states.mjs <outDir> [baseUrl]
// Writes <outDir>/*.png and <outDir>/shell-recreation.json. Viewport screenshots only (no captureBeyondViewport).
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const OUT = process.argv[2] ?? 'specs/001-trackier-site-recreation/visual-diff/shell';
const BASE = process.argv[3] ?? 'http://localhost:5173';
mkdirSync(OUT, { recursive: true });
const PORT = 9350;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${process.env.TMPDIR || '/tmp'}/chrome-shell-rec`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((x) => x.type === 'page'); } catch { /* not ready */ } await sleep(250); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); return r.result?.result?.value ?? { error: r.result?.exceptionDetails?.exception?.description?.slice(0, 300) }; };
await send('Page.enable');
const open = async (path, width, height = 900) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 768 });
  await send('Page.navigate', { url: BASE + path }); await sleep(1800);
};
const shot = async (name, clip) => { const s = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 } } : {}) }); writeFileSync(`${OUT}/${name}.png`, Buffer.from(s.result.data, 'base64')); };
const move = (x, y) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
const click = async (x, y) => { await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 }); await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 }); };
const result = { header: {}, menus: {}, mobile: {}, footer: {} };

for (const [theme, path] of [['onDark', '/'], ['onLight', '/performance-marketing-software/']]) {
  for (const width of [1440, 1280, 1025]) {
    await open(path, width);
    result.header[`${theme}@${width}`] = await ev(`(()=>{const h=document.querySelector('header');const r=h.getBoundingClientRect();const B=(e)=>{const q=e.getBoundingClientRect();return {x:Math.round(q.left),y:Math.round(q.top),w:Math.round(q.width),h:Math.round(q.height)}};
      return {h:Math.round(r.height),bg:getComputedStyle(h).backgroundColor,logo:B(h.querySelector('a[aria-label="Trackier home"] span')),
      titles:[...h.querySelectorAll('.nav-title')].filter(e=>e.getBoundingClientRect().width>0).map(e=>({text:e.textContent.trim(),...B(e),color:getComputedStyle(e).color})),
      buttons:[...h.querySelectorAll('a')].filter(a=>/Request Demo|Free Trial/.test(a.textContent)&&a.getBoundingClientRect().width>0).map(a=>({text:a.textContent.trim(),...B(a)}))}})()`);
    if (width === 1440) await shot(`header-${theme}@1440`, { x: 0, y: 0, width: 1440, height: 100 });
  }
}

await open('/', 1440);
for (const label of ['Platform', 'Resources', 'Why Trackier']) {
  const c = await ev(`(()=>{const b=[...document.querySelectorAll('header .nav-title')].find(e=>e.textContent.trim()===${JSON.stringify(label)});const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
  await move(c.x, c.y); await sleep(800);
  result.menus[label] = await ev(`(()=>{const t=[...document.querySelectorAll('header .nav-title')].find(e=>e.textContent.trim()===${JSON.stringify(label)});const p=document.getElementById(t.getAttribute('aria-controls'));if(!p)return null;const card=p.firstElementChild;const B=(e)=>{const q=e.getBoundingClientRect();return {x:Math.round(q.left),y:Math.round(q.top),w:Math.round(q.width),h:Math.round(q.height)}};
    return {expanded:t.getAttribute('aria-expanded'),triggerColor:getComputedStyle(t).color,panel:B(p),card:{...B(card),radius:getComputedStyle(card).borderRadius,shadow:getComputedStyle(card).boxShadow},links:[...p.querySelectorAll('a')].map(a=>({text:a.textContent.trim().replace(/\\s+/g,' '),...B(a)}))}})()`);
  await shot(`menu-${label.toLowerCase().replace(/ /g, '-')}@1440`, { x: 0, y: 0, width: 1440, height: 700 });
  await move(720, 880); await sleep(600);
}

for (const width of [375, 768]) {
  await open('/', width);
  await shot(`mobile-closed@${width}`, { x: 0, y: 0, width, height: 300 });
  const tg = await ev(`(()=>{const b=document.querySelector('header button[aria-label="Open menu"]');const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,box:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]}})()`);
  await click(tg.x, tg.y); await sleep(500);
  const openState = await ev(`(()=>{const tg=document.querySelector('header button[aria-controls][aria-label$="menu"]');const n=document.getElementById(tg.getAttribute('aria-controls'));const r=n.getBoundingClientRect();return {nav:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],rows:[...n.querySelectorAll(':scope > ul > li > button, :scope > ul > li > a')].map(e=>{const q=e.getBoundingClientRect();return {text:e.textContent.trim(),y:Math.round(q.top),h:Math.round(q.height)}}),bodyOverflow:getComputedStyle(document.body).overflow}})()`);
  await shot(`mobile-open@${width}`);
  const first = openState.rows[0]; await click(60, first.y + first.h / 2); await sleep(500);
  await shot(`mobile-platform@${width}`);
  result.mobile[width] = { toggle: tg.box, open: openState };
}

for (const width of [1440, 768, 375]) {
  await open('/', width);
  result.footer[width] = await ev(`(()=>{const f=document.querySelector('footer');const top=f.getBoundingClientRect().top;const B=(e)=>{const q=e.getBoundingClientRect();return {x:Math.round(q.left),y:Math.round(q.top-top),w:Math.round(q.width),h:Math.round(q.height)}};
    return {h:Math.round(f.getBoundingClientRect().height),logo:B(f.querySelector('img')),headings:[...f.querySelectorAll('h2')].map(h=>({text:h.textContent,...B(h)})),badges:[...f.querySelectorAll('ul img')].map(i=>({alt:i.alt,...B(i)}))}})()`);
}

writeFileSync(`${OUT}/shell-recreation.json`, JSON.stringify(result, null, 1));
console.log('captured shell states →', OUT);
ws.close(); chrome.kill(); process.exit(0);
