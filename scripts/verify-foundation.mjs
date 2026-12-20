// Phase 1 verification against the dev server (headless Chrome over CDP). Checks routing, tokens, typography,
// measured button styles + hover, focus style, keyboard behaviour of primitives, breakpoints, overflow, reduced motion, CLS.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
// Usage: node scripts/verify-foundation.mjs <out.json>  (dev server on :5173). Phase 1 foundation checks.
const BASE = 'http://localhost:5173'; const OUT = process.argv[2] ?? 'verify-foundation.json';
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=9338', `--user-data-dir=${process.env.TMPDIR}/chrome-verify`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch('http://127.0.0.1:9338/json/list')).json()).find((x) => x.type === 'page'); } catch { /* Chrome not ready yet */ } await sleep(250); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const logs = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown' || (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error')) logs.push(JSON.stringify(m.params).slice(0, 300)); });
const send = (method, params = {}) => Promise.race([new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); }), sleep(15000).then(() => ({ timedOut: method }))]);
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); return r.result?.result?.value ?? r.result?.exceptionDetails?.text; };
await send('Page.enable'); await send('Runtime.enable');
const results = []; const check = (name, pass, detail) => { results.push({ name, pass: !!pass, detail }); console.log(pass ? 'PASS' : 'FAIL', name, detail === undefined ? '' : JSON.stringify(detail)); };
const go = async (path, width, { reduced = false } = {}) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] });
  await send('Page.navigate', { url: BASE + path }); await sleep(1500);
};
const style = (sel, props) => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;const s=getComputedStyle(e);const r=e.getBoundingClientRect();return {${props.map((p) => `${JSON.stringify(p)}:s[${JSON.stringify(p)}]`).join(',')},h:Math.round(r.height)}})()`);
const center = (sel) => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);

// 1. Routing
const TITLES = { '/': 'Partner Marketing Platform for Performance-Driven Growth', '/performance-marketing-software/': 'Best Performance Marketing Software for Marketers | Trackier', '/affiliate-tracking-software/': 'Affiliate Tracking Software with Real-Time Insights | Trackier', '/affiliate-marketing-platform/': 'Affiliate Marketing Platform - Trackier', '/pricing/': 'Trackier Pricing | Flexible & Cost-Effective Business Plans', '/about-us/': 'About Trackier | Our Story, Commitment, Journey & Innovation', '/request-demo/': 'Request Demo | Experience Trackier Partner Platform' };
for (const [p, title] of Object.entries(TITLES)) { await go(p, 1440); check(`route ${p} title`, (await ev('document.title')) === title, await ev('document.title')); }
await go('/pricing', 1440); check('slash-less /pricing redirects to /pricing/', (await ev('location.pathname')) === '/pricing/', await ev('location.pathname'));
await go('/does-not-exist/', 1440); check('unknown URL → 404 page', (await ev('document.title')).startsWith('Page not found'), await ev('document.title'));
check('robots meta noindex present', (await ev(`document.querySelector('meta[name=robots]')?.content`))?.includes('noindex'));

// 2. Typography & tokens (kit page)
await go('/__kit/', 1440);
check('Figtree loaded', await ev(`document.fonts.check('500 20px Figtree')`));
const body = await style('body', ['fontFamily', 'fontSize', 'lineHeight', 'fontWeight', 'color']);
check('body = Figtree 20px/30px 500 black (reference body)', body.fontFamily.startsWith('Figtree') && body.fontSize === '20px' && body.lineHeight === '30px' && body.fontWeight === '500' && body.color === 'rgb(0, 0, 0)', body);
const typeSizes = async () => ev(`[...document.querySelectorAll('h2 + .space-y-4 > p')].slice(0,5).map(p=>getComputedStyle(p).fontSize+'/'+getComputedStyle(p).fontWeight)`);
check('type roles @1440 (hero 68/700, page 62/700, showcase 60/700, split 42/400, section 36/700)', JSON.stringify(await typeSizes()) === JSON.stringify(['68px/700', '62px/700', '60px/700', '42px/400', '36px/700']), await typeSizes());

// 3. Measured buttons (vs computed.json)
const g = await style('a.bg-graphite-button', ['fontSize', 'fontWeight', 'backgroundColor', 'borderTopWidth', 'borderRadius', 'paddingTop', 'paddingLeft', 'color']);
check('graphite button = ref Book a Demo (18/600, rgb(54,57,83), 2px, 5px radius, 10px padding, h42)', g.fontSize === '18px' && g.fontWeight === '600' && g.backgroundColor === 'rgb(54, 57, 83)' && g.borderTopWidth === '2px' && g.borderRadius === '5px' && g.paddingTop === '10px' && g.paddingLeft === '10px' && g.h === 42, g);
const hd = await style('a.bg-footer-ink', ['backgroundColor', 'paddingTop', 'transitionDuration']);
check('headerDemo = ref Request Demo (rgb(35,35,69), 12px padding, h42, 0.4s)', hd.backgroundColor === 'rgb(35, 35, 69)' && hd.paddingTop === '12px' && hd.h === 42 && hd.transitionDuration === '0.4s', hd);
const lm = await style('a.text-forest-green', ['fontSize', 'borderTopWidth', 'borderRadius', 'paddingTop', 'paddingLeft', 'color']);
check('learnMore = ref (18px, 1px border, 3px radius, 6/9px padding, h36, rgb(27,117,91))', lm.fontSize === '18px' && lm.borderRadius === '3px' && lm.paddingTop === '6px' && lm.paddingLeft === '9px' && lm.h === 36 && lm.color === 'rgb(27, 117, 91)', lm);
// Hover (states.json): headerDemo → bg green + navy text; graphite → green text
let c = await center('a.bg-footer-ink'); await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y }); await sleep(700);
const hdh = await style('a.bg-footer-ink', ['backgroundColor', 'color']);
check('headerDemo hover → rgb(39,219,148) bg, rgb(5,10,44) text (states.json)', hdh.backgroundColor === 'rgb(39, 219, 148)' && hdh.color === 'rgb(5, 10, 44)', hdh);
c = await center('a.bg-graphite-button'); await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y }); await sleep(600);
check('graphite hover → text rgb(39,219,148) (states.json)', (await style('a.bg-graphite-button', ['color'])).color === 'rgb(39, 219, 148)');
// Focus style
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1, y: 1 });
await ev(`document.activeElement?.blur()`); await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await sleep(800); // let the 0.3s button transition settle
const fo = await ev(`(()=>{const s=getComputedStyle(document.activeElement);return {tag:document.activeElement.tagName,outline:s.outlineStyle+' '+s.outlineWidth+' '+s.outlineColor,offset:s.outlineOffset,shadow:s.boxShadow}})()`);
check('focus-visible = 2px solid black, 2px offset, 4px white ring (reference)', fo.outline === 'solid 2px rgb(0, 0, 0)' && fo.offset === '2px' && fo.shadow.includes('rgb(255, 255, 255) 0px 0px 0px 4px'), fo);

// 4. Primitives behaviour
await ev(`document.querySelector('[role=tab][aria-selected=true]').focus()`);
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 }); await sleep(150);
check('Tabs: ArrowRight selects next tab and moves focus', (await ev(`[...document.querySelectorAll('[role=tab]')].findIndex(t=>t.getAttribute('aria-selected')==='true')`)) === 1 && (await ev(`document.activeElement.getAttribute('role')`)) === 'tab');
check('Tabs: only the selected panel is shown', (await ev(`[...document.querySelectorAll('[role=tabpanel]')].filter(p=>!p.hidden).length`)) === 1);
const acc = async () => ev(`[...document.querySelectorAll('h3 > button[aria-expanded]')].map(b=>b.getAttribute('aria-expanded'))`);
check('Accordion: first item open by default', JSON.stringify(await acc()) === '["true","false","false"]', await acc());
await ev(`document.querySelectorAll('h3 > button[aria-expanded]')[1].click()`); await sleep(400);
check('Accordion: single mode opens one, closes the other', JSON.stringify(await acc()) === '["false","true","false"]', await acc());
check('Accordion: collapsed panels are inert', await ev(`document.querySelectorAll('[role=region][inert]').length === 2`));
check('Carousels: region + roledescription + labelled slides', await ev(`document.querySelectorAll('[aria-roledescription=carousel]').length===2 && document.querySelector('[aria-roledescription=slide]').getAttribute('aria-label')==='1 of 8'`));
c = await center('button.border-midnight-navy'); await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: c.x, y: c.y, button: 'left', clickCount: 1 }); await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: c.x, y: c.y, button: 'left', clickCount: 1 }); await sleep(400);
check('Dialog: opens as modal', await ev(`document.querySelector('dialog').open && document.querySelector('dialog').matches(':modal')`));
check('Dialog: page scroll locked while open', (await ev(`document.body.style.overflow`)) === 'hidden');
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await sleep(400);
check('Dialog: Escape closes and focus returns to trigger', !(await ev(`document.querySelector('dialog').open`)) && (await ev(`document.activeElement.textContent`)) === 'Open dialog', await ev('document.activeElement.textContent'));
check('Dialog: scroll unlocked after close', (await ev(`document.body.style.overflow`)) === '');

// 5. Responsive foundation
const label = () => ev(`[...document.querySelectorAll('[data-section="kit.breakpoints"] span')].filter(s=>getComputedStyle(s).display!=='none').map(s=>s.textContent).join('|')`);
for (const [w, expect] of [[375, 'Mobile (≤767px)'], [767, 'Mobile (≤767px)'], [768, 'Tablet (768–1024px)'], [1024, 'Tablet (768–1024px)'], [1025, 'Desktop (≥1025px)'], [1440, 'Desktop (≥1025px)']]) {
  await go('/__kit/', w); check(`breakpoint @${w}px → ${expect}`, (await label()) === expect, await label());
}
await go('/__kit/', 375);
check('mobile type sizes @375 (hero 38, showcase 45, split 28, section 30)', JSON.stringify(await ev(`[...document.querySelectorAll('h2 + .space-y-4 > p')].map(p=>getComputedStyle(p).fontSize)`).then((a) => [a[0], a[2], a[3], a[4]])) === JSON.stringify(['38px', '45px', '28px', '30px']));
check('mobile button text 16px @375', (await style('a.bg-graphite-button', ['fontSize'])).fontSize === '16px');
check('container gutter 10px @375', (await style('main > div', ['paddingLeft'])).paddingLeft === '10px');
await go('/__kit/', 1440); check('container max 1320px @1440 (+20px gutters)', (await style('main > div', ['maxWidth', 'paddingLeft'])).maxWidth === '1320px');
for (const w of [320, 1920]) for (const p of ['/', '/pricing/', '/does-not-exist/']) {
  await go(p, w); check(`no horizontal overflow ${p} @${w}`, await ev('document.documentElement.scrollWidth <= innerWidth'), await ev('[document.documentElement.scrollWidth, innerWidth]'));
}

// 6. Reduced motion
await go('/__kit/', 1440, { reduced: true });
await ev(`window.scrollTo(0, document.body.scrollHeight)`); await sleep(1500);
check('reduced motion: no reveal pending/animating', (await ev(`document.querySelectorAll('[data-reveal]').length`)) === 0);
await go('/__kit/', 1440);
await ev(`window.scrollTo(0, document.body.scrollHeight)`); await sleep(2000);
check('motion on: reveals played below the fold', (await ev(`document.querySelectorAll('[data-reveal="played"]').length`)) >= 4, await ev(`document.querySelectorAll('[data-reveal="played"]').length`));

// 7. Layout shift on load (font swap with metric-matched fallback)
await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true });
await go('/__kit/', 1440);
await send('Page.navigate', { url: BASE + '/__kit/' });
await sleep(2500);
const cls = await ev(`new Promise(r=>{let v=0;new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) v+=e.value}).observe({type:'layout-shift',buffered:true});setTimeout(()=>r(v),300)})`);
check('CLS on cold load ≤ 0.1 (font swap with fallback)', cls <= 0.1, cls);
check('no console errors / exceptions', logs.length === 0, logs.slice(0, 3));

writeFileSync(OUT, JSON.stringify({ ranAt: new Date().toISOString(), results }, null, 1));
console.log(`\n${results.filter((r) => r.pass).length}/${results.length} passed`);
ws.close(); chrome.kill(); process.exit(0);
