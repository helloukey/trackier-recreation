// Compare free Google fonts against Gilroy metrics in headless Chrome (local comparison only).
import { spawn } from 'node:child_process';
const CANDIDATES = ['Outfit', 'Urbanist', 'Plus Jakarta Sans', 'Manrope', 'Figtree', 'Lexend', 'Sora', 'Poppins', 'Red Hat Display'];
const SAMPLES = [
  { text: 'One Platform-Multiple Solutions for Brands', size: 68, weight: 700 },
  { text: 'Endless Opportunities to Scale, Manage & Optimize', size: 36, weight: 700 },
  { text: 'Elevate Partnerships, Amplify Performance', size: 36, weight: 600 },
  { text: 'Trackier’s partner marketing platform streamlines your marketing efforts, offering detailed reports.', size: 20, weight: 500 },
  { text: 'Expand your affiliate reach and efficiency with 700+ seamless integrations with media networks.', size: 18, weight: 400 },
];
const gilroy = [400, 500, 600, 700].map((w) => `@font-face{font-family:G;font-weight:${w};src:url('https://trackier.com/wp-content/uploads/2024/12/Gilroy-${{400:'Regular-1-1',500:'Medium-1',600:'SemiBold-1',700:'Bold-2'}[w]}.ttf')}`).join('');
const gf = 'https://fonts.googleapis.com/css2?' + CANDIDATES.map((f) => `family=${f.replace(/ /g, '+')}:wght@400;500;600;700`).join('&') + '&display=block';
const html = `<html><head><link rel="stylesheet" href="${gf}"><style>${gilroy} span{white-space:nowrap}</style></head><body></body></html>`;
const PORT = 9334;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=' + (process.env.TMPDIR || '/tmp') + '/chrome-font-profile`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((x) => x.type === 'page'); } catch {} await sleep(250); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable');
await send('Page.navigate', { url: 'data:text/html;base64,' + Buffer.from(html).toString('base64') });
await sleep(1500);
const expr = `(async()=>{const fams=['G',...${JSON.stringify(CANDIDATES)}];const S=${JSON.stringify(SAMPLES)};
 await Promise.all(fams.flatMap(f=>[400,500,600,700].map(w=>document.fonts.load(w+' 40px "'+f+'"'))));await document.fonts.ready;
 const out={};for(const f of fams){out[f]={widths:[],ok:document.fonts.check('700 40px "'+f+'"')};
  for(const s of S){const el=document.createElement('span');el.style.cssText='font-family:"'+f+'";font-size:'+s.size+'px;font-weight:'+s.weight;el.textContent=s.text;document.body.appendChild(el);out[f].widths.push(el.getBoundingClientRect().width);el.remove();}
  const c=document.createElement('canvas').getContext('2d');c.font='700 100px "'+f+'"';const m=c.measureText('x');out[f].xHeight=m.actualBoundingBoxAscent;c.font='700 100px "'+f+'"';out[f].capHeight=c.measureText('H').actualBoundingBoxAscent;}
 return out;})()`;
const r = (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.result.value;
const g = r.G;
const rows = Object.entries(r).filter(([k]) => k !== 'G').map(([f, v]) => {
  const ratios = v.widths.map((w, i) => w / g.widths[i]);
  const dev = ratios.reduce((a, x) => a + Math.abs(1 - x), 0) / ratios.length;
  return { font: f, loaded: v.ok, meanWidthDev: +(dev * 100).toFixed(1), ratios: ratios.map((x) => +x.toFixed(3)), xHeightRatio: +(v.xHeight / g.xHeight).toFixed(3), capRatio: +(v.capHeight / g.capHeight).toFixed(3) };
}).sort((a, b) => a.meanWidthDev - b.meanWidthDev);
console.log('Gilroy loaded:', g.ok, 'widths:', g.widths.map(Math.round));
console.table(rows);
ws.close(); chrome.kill(); process.exit(0);
