// Capture interactive states from the live reference (hover/click only — never types or submits).
// Usage: node capture-states.mjs <referenceDir>
// Writes <referenceDir>/states/*.png and <referenceDir>/measurements/states.json
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = process.argv[2];
mkdirSync(`${OUT}/states`, { recursive: true });
const PORT = 9335;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${process.env.TMPDIR || '/tmp'}/chrome-states-profile`, '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((x) => x.type === 'page'); } catch {} await sleep(250); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const listeners = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else listeners.forEach((f) => f(m)); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, (m) => (m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result))); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await Promise.race([send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }), sleep(45000).then(() => { throw new Error('evaluate timeout'); })]); return r.result.value; };
await send('Page.enable'); await send('Runtime.enable');
const DESK = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const IPH = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';

async function open(path, width) {
  const mobile = width < 768;
  await send('Emulation.setDeviceMetricsOverride', { width, height: mobile ? 812 : 900, deviceScaleFactor: 1, mobile });
  await send('Emulation.setUserAgentOverride', { userAgent: width < 1024 ? IPH : DESK });
  const loaded = new Promise((r) => { const f = (m) => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(f), 1); r(); } }; listeners.push(f); });
  await send('Page.navigate', { url: `https://trackier.com${path}` }); await Promise.race([loaded, sleep(30000)]);
  for (let i = 0; i < 3; i++) await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5 + i, y: 890 });
  await sleep(3500); // delayed JS starts on interaction
}
const shot = async (name, clip) => { const s = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 } } : {}) }); writeFileSync(`${OUT}/states/${name}.png`, Buffer.from(s.data, 'base64')); };
const center = (sel, idx = 0) => ev(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(sel)})].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0})[${idx}];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
const STYLE = `(e)=>{const s=getComputedStyle(e);return {color:s.color,bg:s.backgroundColor,border:s.border,borderColor:s.borderColor,shadow:s.boxShadow,transform:s.transform,textDecoration:s.textDecorationLine,opacity:s.opacity,outline:s.outline}}`;
const styleOf = (sel, idx = 0) => ev(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(sel)})].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0})[${idx}];return e?(${STYLE})(e):null})()`);
const result = { capturedAt: '2026-12-20', hover: {}, menus: {}, mobileNav: null, chatPopup: null, notes: [] };

// 1. Hover states (desktop, 1440)
const HOVERS = [
  ['/', 'header-request-demo', '.elementor-location-header a.elementor-button', 0],
  ['/', 'header-free-trial', '.elementor-location-header a.elementor-button', 1],
  ['/', 'hero-book-demo', '[data-elementor-type="wp-page"] a.elementor-button', 0],
  ['/', 'hero-explore-platform', '[data-elementor-type="wp-page"] a.elementor-button', 1],
  ['/', 'industry-learn-more', 'a[href="/ecommerce/"]', 0],
  ['/', 'mcp-pill', 'a[href*="trackier-mcp"]', 0],
  ['/', 'cta-book-demo-green', 'a[href="/request-demo/"]', 2],
  ['/', 'faq-question', '.elementor-tab-title, .e-n-accordion-item-title, .elementor-accordion-title', 1],
  ['/', 'feature-tab', 'a[href="#ac-features"]', 1],
  ['/', 'nav-title', '.e-n-menu-title', 1],
  ['/', 'footer-link', '.elementor-location-footer a[href="/about-us"]', 0],
  ['/', 'footer-social', '.elementor-location-footer .elementor-social-icon', 0],
  ['/pricing/', 'pricing-trial-button', 'a[href="/free-trial/"]', 0],
  ['/pricing/', 'pricing-feature-card', '.elementor-widget-icon-box', 0],
  ['/about-us/', 'about-view-roles', 'a[href="/career"]', 0],
  ['/performance-marketing-software/', 'perf-free-trial', 'a[href="/free-trial/"]', 0],
];
let currentPath = null;
for (const [path, name, sel, idx] of HOVERS) {
  try {
    if (path !== currentPath) { await open(path, 1440); currentPath = path; }
    const c = await center(sel, idx); if (!c) { result.notes.push(`hover ${name}: selector not found`); continue; }
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 2, y: 2 }); await sleep(600);
    const before = await styleOf(sel, idx);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y }); await sleep(700);
    const after = await styleOf(sel, idx);
    const changed = Object.fromEntries(Object.keys(after || {}).filter((k) => before && before[k] !== after[k]).map((k) => [k, { from: before[k], to: after[k] }]));
    result.hover[name] = { page: path, selector: sel, index: idx, changed };
    await shot(`hover-${name}@1440`, { x: Math.max(0, c.x - 220), y: Math.max(0, c.y - 60), width: 440, height: 120 });
    console.log('hover', name, Object.keys(changed).join(',') || '(no change)');
  } catch (e) { result.notes.push(`hover ${name}: ${e.message}`); }
}

// 2. Desktop menus open (hover), 1440
await open('/', 1440);
for (const [i, label] of ['Platform', 'Resources', 'Why Trackier'].entries()) {
  try {
    const titles = await ev(`[...document.querySelectorAll('.e-n-menu-title')].filter(x=>x.getBoundingClientRect().width>0).map(x=>x.innerText.trim().split('\\n')[0])`);
    const idx = titles.findIndex((x) => x.startsWith(label));
    const c = await center('.e-n-menu-title', idx);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y }); await sleep(900);
    const panel = await ev(`(()=>{const p=[...document.querySelectorAll('.e-n-menu-content > .e-con')].find(x=>getComputedStyle(x).display!=='none'&&x.getBoundingClientRect().height>0);if(!p)return null;const r=p.getBoundingClientRect();const s=getComputedStyle(p);
      return {rect:{x:r.left,y:r.top,w:r.width,h:r.height},bg:s.backgroundColor,shadow:s.boxShadow,radius:s.borderRadius,
      groups:[...p.querySelectorAll('h1,h2,h3,h4,h5,h6,.elementor-heading-title,strong')].map(x=>x.innerText.trim()).filter(Boolean).slice(0,10),
      links:[...p.querySelectorAll('a')].map(a=>({text:a.innerText.trim().replace(/\\s+/g,' '),href:a.getAttribute('href'),hasIcon:!!a.querySelector('img,svg,i')})).filter(l=>l.text),
      images:p.querySelectorAll('img').length}})()`);
    result.menus[label] = panel;
    await shot(`menu-${label.toLowerCase().replace(/ /g, '-')}@1440`, { x: 0, y: 0, width: 1440, height: Math.min(900, (panel?.rect.y || 0) + (panel?.rect.h || 600) + 20) });
    console.log('menu', label, panel ? `${panel.links.length} links, icons=${panel.links.filter((l) => l.hasIcon).length}` : 'NOT OPEN');
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 720, y: 880 }); await sleep(700);
  } catch (e) { result.notes.push(`menu ${label}: ${e.message}`); }
}

// 3. Mobile nav (375): click toggle, then expand Platform
try {
  await open('/', 375);
  await shot('mobile-nav-closed@375');
  const tg = await center('.e-n-menu-toggle');
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: tg.x, y: tg.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: tg.x, y: tg.y, button: 'left', clickCount: 1 }); await sleep(900);
  const nav = await ev(`(()=>{const h=document.querySelector('.e-n-menu-heading');const s=h?getComputedStyle(h):null;const r=h?h.getBoundingClientRect():null;
    return {toggleExpanded:document.querySelector('.e-n-menu-toggle')?.getAttribute('aria-expanded'),panel:r?{y:r.top,h:r.height,w:r.width}:null,bg:s&&s.backgroundColor,
    items:[...document.querySelectorAll('.e-n-menu-title')].filter(x=>x.getBoundingClientRect().height>0).map(x=>x.innerText.trim().split('\\n')[0]),
    bodyOverflow:getComputedStyle(document.body).overflow}})()`);
  await shot('mobile-nav-open@375');
  const pi = await center('.e-n-menu-title', 0);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pi.x, y: pi.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pi.x, y: pi.y, button: 'left', clickCount: 1 }); await sleep(900);
  nav.platformExpandedLinks = await ev(`[...document.querySelectorAll('.e-n-menu-content a')].filter(a=>a.getBoundingClientRect().height>0).map(a=>a.innerText.trim().replace(/\\s+/g,' ')).filter(Boolean)`);
  await shot('mobile-nav-platform@375');
  result.mobileNav = nav; console.log('mobile nav', JSON.stringify(nav).slice(0, 200));
} catch (e) { result.notes.push(`mobileNav: ${e.message}`); }

// 4. Chat popup (click the 💬 button only)
try {
  await open('/', 1440);
  const cb = await center('a[href="#trackier-contact-form"]');
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: cb.x, y: cb.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: cb.x, y: cb.y, button: 'left', clickCount: 1 }); await sleep(3000);
  result.chatPopup = await ev(`(()=>{const p=document.querySelector('[data-elementor-id="45226"]');const m=p?p.closest('.dialog-widget, .elementor-popup-modal')||p:null;if(!m)return null;const r=m.getBoundingClientRect();
    return {visible:r.height>0,rect:{x:r.left,y:r.top,w:r.width,h:r.height},text:m.innerText.trim().slice(0,1500),
    fields:[...m.querySelectorAll('input,select,textarea,button')].filter(x=>x.type!=='hidden').map(x=>({tag:x.tagName.toLowerCase(),type:x.type,name:x.name,placeholder:x.placeholder,required:x.required,label:(x.labels&&x.labels[0]?x.labels[0].innerText.trim():'')})),
    iframes:[...m.querySelectorAll('iframe')].map(f=>f.src||f.dataset.lazySrc)}})()`);
  await shot('chat-popup@1440');
  console.log('chat popup', JSON.stringify(result.chatPopup).slice(0, 300));
} catch (e) { result.notes.push(`chat: ${e.message}`); }

writeFileSync(`${OUT}/measurements/states.json`, JSON.stringify(result, null, 1));
console.log('notes', result.notes);
ws.close(); chrome.kill(); process.exit(0);
