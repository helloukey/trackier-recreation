// Headless-Chrome reference capture over CDP (no dependencies).
// Usage: node capture.mjs <outDir> [measure-only]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = process.argv[2]; const MEASURE_ONLY = process.argv[3] === 'measure-only';
mkdirSync(`${OUT}/screenshots`, { recursive: true }); mkdirSync(`${OUT}/measurements`, { recursive: true });
const PAGES = {
  home: '/', 'performance-marketing-software': '/performance-marketing-software/',
  'affiliate-tracking-software': '/affiliate-tracking-software/', 'affiliate-marketing-platform': '/affiliate-marketing-platform/',
  pricing: '/pricing/', 'about-us': '/about-us/', 'request-demo': '/request-demo/',
};
const WIDTHS = [375, 768, 1280, 1440];
const PORT = 9333;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${process.env.TMPDIR || "/tmp"}/chrome-capture-profile`,
  '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 40; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); target = l.find((t) => t.type === 'page'); if (target) break; } catch {} await sleep(250); }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map(); const listeners = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } else listeners.forEach((f) => f(m)); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, (m) => (m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result))); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expr) => { const r = await Promise.race([send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }), sleep(45000).then(() => { throw new Error('evaluate timeout'); })]); return r.result.value; };
await send('Page.enable'); await send('Runtime.enable');
const IPHONE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const DESK_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

async function load(url, width) {
  const mobile = width < 768;
  await send('Emulation.setDeviceMetricsOverride', { width, height: mobile ? 812 : 900, deviceScaleFactor: 1, mobile });
  await send('Emulation.setUserAgentOverride', { userAgent: width < 1024 ? IPHONE_UA : DESK_UA });
  const loaded = new Promise((r) => { const f = (m) => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(f), 1); r(); } }; listeners.push(f); });
  await send('Page.navigate', { url }); await Promise.race([loaded, sleep(30000)]); await sleep(2500);
  // Real input events: WP Rocket delays all JS until user interaction.
  for (let i = 0; i < 4; i++) await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 100 + i * 40, y: 300 + i * 20 });
  await sleep(3000);
  // Wheel-scroll through the page so lazy images load and entrance animations fire.
  const total = await evaluate('document.documentElement.scrollHeight');
  for (let y = 0; y < total + 800; y += 500) { await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 200, y: 400, deltaX: 0, deltaY: 500 }); await sleep(150); }
  await sleep(1500);
  await evaluate('window.scrollTo(0,0)'); await sleep(1500);
  // Safety net: reveal anything still in its pre-animation state; report how many.
  lastForced = await evaluate(`(()=>{const els=[...document.querySelectorAll('.elementor-invisible')];els.forEach(e=>{e.classList.remove('elementor-invisible');e.style.opacity='1'});return els.length})()`);
  // WP Rocket lazy-render uses content-visibility:auto, which skips painting off-screen sections in a full-page capture.
  lastLazy = await evaluate(`(()=>{let n=0;document.querySelectorAll('*').forEach(e=>{if(getComputedStyle(e).contentVisibility==='auto'){e.style.contentVisibility='visible';n++}});return n})()`);
  await sleep(2000);
}
let lastForced = 0; let lastLazy = 0;

const MEASURE = `(() => {
  const cs = (el) => getComputedStyle(el);
  const pick = (el) => { const s = cs(el); const r = el.getBoundingClientRect(); return {
    text: (el.innerText||'').trim().slice(0,60), tag: el.tagName.toLowerCase(), cls: (el.className&&el.className.baseVal===undefined?el.className:'').toString().slice(0,80),
    font: s.fontFamily.split(',')[0], size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing, color: s.color, bg: s.backgroundColor,
    bgImage: s.backgroundImage.slice(0,140), radius: s.borderRadius, border: s.border, shadow: s.boxShadow, padding: s.padding, transition: s.transition.slice(0,120),
    textTransform: s.textTransform, textAlign: s.textAlign, w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.left), y: Math.round(r.top + scrollY) }; };
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && cs(el).visibility !== 'hidden'; };
  const all = (sel, n=40) => [...document.querySelectorAll(sel)].filter(vis).slice(0, n).map(pick);
  const root = cs(document.documentElement); const vars = {};
  for (const sheet of document.styleSheets) { try { for (const rule of sheet.cssRules) { if (rule.selectorText && /^(:root|\\.elementor-kit-\\d+)$/.test(rule.selectorText)) { for (const p of rule.style) if (p.startsWith('--e-global') || p.startsWith('--container') || p.startsWith('--widgets')) vars[p] = rule.style.getPropertyValue(p).trim(); } } } catch {} }
  const header = document.querySelector('header, .elementor-location-header');
  const sections = [...document.querySelectorAll('[data-elementor-type="wp-page"] > .e-parent, [data-elementor-type="wp-page"] > section, [data-elementor-type="wp-page"] > .elementor-section')].filter(vis).map((el) => { const p = pick(el); const inner = el.querySelector(':scope > .e-con-inner'); return { y: p.y, h: p.h, bg: p.bg, bgImage: p.bgImage, padding: p.padding, innerW: inner ? Math.round(inner.getBoundingClientRect().width) : null, heading: (el.querySelector('h1,h2,h3')||{}).innerText?.trim().slice(0,60) }; });
  return {
    url: location.pathname, vw: innerWidth, docH: document.documentElement.scrollHeight, body: pick(document.body), vars,
    breakpoints: (window.elementorFrontendConfig||{}).responsive?.activeBreakpoints || null,
    header: header ? { ...pick(header), position: cs(header).position, z: cs(header).zIndex, sticky: [...header.querySelectorAll('*')].some(e=>['sticky','fixed'].includes(cs(e).position)) || ['sticky','fixed'].includes(cs(header).position), stickyCfg: header.querySelector('[data-settings*="sticky"]')?.getAttribute('data-settings')?.slice(0,200) } : null,
    navTitles: all('.e-n-menu-title, .e-n-menu-toggle', 10), headings: all('h1,h2,h3,h4', 60), paras: all('p', 12),
    buttons: all('a.elementor-button, .elementor-button, button[type=submit], a[class*="btn"]', 25),
    inputs: all('input:not([type=hidden]), select, textarea', 20), sections,
    images: [...document.images].filter(vis).length, brokenImages: [...document.images].filter(i => i.complete && i.naturalWidth === 0 && vis(i)).map(i=>i.currentSrc||i.src).slice(0,10),
    anims: [...document.querySelectorAll('[data-settings*="_animation"],[data-settings*="animation"]')].slice(0,15).map(e=>e.getAttribute('data-settings').slice(0,160)),
    swipers: [...document.querySelectorAll('.swiper, .swiper-container')].map(e => (e.closest('[data-settings]')||e).getAttribute('data-settings')?.slice(0,200)).slice(0,8),
  }; })()`;

const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
let results = {}; try { results = JSON.parse((await import('node:fs')).readFileSync(`${OUT}/measurements/computed.json`, 'utf8')); } catch {}
for (const [name, path] of Object.entries(PAGES)) {
  for (const w of WIDTHS) {
    if (ONLY && !ONLY.includes(`${name}@${w}`)) continue;
    const url = `https://trackier.com${path}`;
    try {
      await load(url, w);
      { results[`${name}@${w}`] = await evaluate(MEASURE); }
      if (!MEASURE_ONLY) {
        const h = await evaluate('document.documentElement.scrollHeight');
        const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: Math.min(h, 16000), scale: 1 } });
        writeFileSync(`${OUT}/screenshots/${name}@${w}.png`, Buffer.from(shot.data, 'base64'));
      }
      console.log('ok', name, w, 'forcedVisible=' + lastForced, 'lazyRenderRevealed=' + lastLazy);
    } catch (e) { console.log('FAIL', name, w, e.message); }
  }
}
writeFileSync(`${OUT}/measurements/computed.json`, JSON.stringify(results, null, 1));
ws.close(); chrome.kill(); process.exit(0);
