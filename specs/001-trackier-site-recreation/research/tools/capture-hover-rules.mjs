// Extract the reference's own CSS :hover / :focus rules that apply to key interactive elements (read-only).
// Usage: node capture-hover-rules.mjs <referenceDir>  → merges `hoverRules` into <referenceDir>/measurements/states.json
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const OUT = process.argv[2]; const PORT = 9336;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${process.env.TMPDIR || '/tmp'}/chrome-hover-profile`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((x) => x.type === 'page'); } catch {} await sleep(250); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const listeners = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else listeners.forEach((f) => f(m)); });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.result.value;
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
const TARGETS = {
  '/': {
    'header-cta': '.elementor-location-header a.elementor-button', 'hero-button': '[data-elementor-type="wp-page"] a.elementor-button',
    'learn-more': 'a[href="/ecommerce/"]', 'mcp-pill': 'a[href*="trackier-mcp"]', 'feature-tab': 'a[href="#ac-features"]',
    'faq-title': '.e-n-accordion-item-title, .elementor-tab-title', 'nav-title': '.e-n-menu-title', 'menu-link': '.e-n-menu-content a',
    'footer-link': '.elementor-location-footer a', 'social-icon': '.elementor-social-icon', 'industry-card': '.elementor-widget-icon-box',
  },
  '/pricing/': { 'pricing-card': '.elementor-widget-icon-box', 'pricing-button': '[data-elementor-type="wp-page"] a.elementor-button' },
  '/performance-marketing-software/': { 'image-box': '.elementor-widget-image-box', 'perf-button': '[data-elementor-type="wp-page"] a.elementor-button' },
};
const out = {};
for (const [path, map] of Object.entries(TARGETS)) {
  const loaded = new Promise((r) => { const f = (m) => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(f), 1); r(); } }; listeners.push(f); });
  await send('Page.navigate', { url: `https://trackier.com${path}` }); await Promise.race([loaded, sleep(30000)]);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 3, y: 890 }); await sleep(3500);
  out[path] = await ev(`(()=>{const T=${JSON.stringify(map)};const rules=[];
    const walk=(list)=>{for(const r of list){if(r.cssRules&&!r.selectorText)walk(r.cssRules);else if(r.selectorText&&/:(hover|focus|focus-visible|active)/.test(r.selectorText))rules.push(r)}};
    for(const s of document.styleSheets){try{walk(s.cssRules)}catch{}}
    const res={};
    for(const [name,sel] of Object.entries(T)){const els=[...document.querySelectorAll(sel)].filter(e=>e.getBoundingClientRect().width>0).slice(0,3);if(!els.length){res[name]='not found';continue}
      const hits=new Map();
      for(const r of rules){for(const part of r.selectorText.split(',')){const base=part.replace(/:(hover|focus-visible|focus|active)/g,'').trim();
        // the state may sit on the element or an ancestor; base selector must match element or a descendant of it
        let ok=false;try{ok=els.some(e=>e.matches(base)||!!e.querySelector(base)||e.closest(base))}catch{}
        if(ok&&!/elementor-editor|e-con-inner\\s*$/.test(part)){const key=part.trim();if(!hits.has(key))hits.set(key,r.style.cssText.slice(0,300))}}}
      res[name]=[...hits.entries()].filter(([k,v])=>v&&!/^(cursor|outline: none;?)\\s*$/.test(v)).slice(0,12).map(([k,v])=>({selector:k.slice(0,160),style:v}))}
    return res})()`);
  console.log(path, Object.fromEntries(Object.entries(out[path]).map(([k, v]) => [k, Array.isArray(v) ? v.length : v])));
}
const p = `${OUT}/measurements/states.json`; const states = JSON.parse(readFileSync(p, 'utf8'));
states.hoverRules = out; writeFileSync(p, JSON.stringify(states, null, 1));
ws.close(); chrome.kill(); process.exit(0);
