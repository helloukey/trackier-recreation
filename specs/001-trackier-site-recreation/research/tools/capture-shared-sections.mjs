// Measure shared section components on the reference (read-only): logo strip, FAQ accordion, testimonial cards,
// pricing icon boxes, performance image boxes. Usage: node capture-shared-sections.mjs <referenceDir>
// → <referenceDir>/measurements/shared-sections.json
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const OUT = process.argv[2];
const PORT = 9352;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${process.env.TMPDIR || '/tmp'}/chrome-shared`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((x) => x.type === 'page'); } catch { /* not ready */ } await sleep(250); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const listeners = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else listeners.forEach((f) => f(m)); });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await Promise.race([send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }), sleep(30000).then(() => ({ result: { exceptionDetails: { exception: { description: 'evaluate timeout (30s)' } } } }))]); return r.result?.result?.value ?? { error: r.result?.exceptionDetails?.exception?.description?.slice(0, 200) }; };
await send('Page.enable');
const DESK = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const IPH = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
async function open(path, width) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  await send('Emulation.setUserAgentOverride', { userAgent: width < 1024 ? IPH : DESK });
  const loaded = new Promise((r) => { const f = (m) => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(f), 1); r(); } }; listeners.push(f); });
  console.log('open', path, width); await send('Page.navigate', { url: `https://trackier.com${path}` }); await Promise.race([loaded, sleep(30000)]);
  for (let i = 0; i < 3; i++) await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5 + i, y: 890 });
  await sleep(3500);
  const total = await ev('document.documentElement.scrollHeight');
  for (let y = 0; y < total; y += 600) { await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 200, y: 400, deltaX: 0, deltaY: 600 }); await sleep(80); }
  await sleep(1200);
}
const HELP = `const S=(e)=>{if(!e)return null;const s=getComputedStyle(e);const r=e.getBoundingClientRect();return {x:Math.round(r.left),y:Math.round(r.top+scrollY),w:Math.round(r.width),h:Math.round(r.height),font:s.fontSize+'/'+s.lineHeight+' '+s.fontWeight,color:s.color,bg:s.backgroundColor,radius:s.borderRadius,border:s.border,pad:s.padding,shadow:s.boxShadow,align:s.textAlign}};
 const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0};`;
const out = {};
for (const width of [1440, 375]) {
  await open('/', width);
  out[`home@${width}`] = await ev(`(()=>{${HELP}
    const car=document.querySelector('.elementor-widget-image-carousel');const slides=[...car.querySelectorAll('.swiper-slide')].filter(vis);
    const imgs=slides.slice(0,6).map(s=>({slide:S(s),img:S(s.querySelector('img'))}));
    const faqH=[...document.querySelectorAll('h2')].find(h=>/Frequently Asked/.test(h.innerText));const acc=document.querySelector('.accordion-aman .elementor-accordion')||[...document.querySelectorAll('.elementor-accordion')].pop();
    const items=[...acc.querySelectorAll('.elementor-accordion-item')].map(it=>({item:S(it),title:S(it.querySelector('.elementor-tab-title')),titleText:S(it.querySelector('.elementor-accordion-title')),icon:S(it.querySelector('.elementor-accordion-icon svg:not([style*="none"])')||it.querySelector('.elementor-accordion-icon')),content:S(it.querySelector('.elementor-tab-content')),contentP:S(it.querySelector('.elementor-tab-content p')),link:S(it.querySelector('.elementor-tab-content a')),expanded:it.querySelector('.elementor-tab-title').getAttribute('aria-expanded')}));
    return {logoStrip:{widget:S(car),slides:imgs,section:S(car.closest('.e-con.e-parent'))},faq:{heading:S(faqH),wrapper:S(acc),items}}})()`);
}
for (const width of [1440, 375]) {
  await open('/performance-marketing-software/', width);
  out[`performance@${width}`] = await ev(`(()=>{${HELP}
    const tc=document.querySelector('.elementor-widget-testimonial-carousel');const slide=[...tc.querySelectorAll('.swiper-slide')].filter(vis)[0];const box=slide.querySelector('.testimonial_box');
    const ib=[...document.querySelectorAll('.elementor-widget-image-box')].filter(vis).slice(0,2).map(b=>({box:S(b),wrap:S(b.querySelector('.elementor-image-box-wrapper')),img:S(b.querySelector('img')),title:S(b.querySelector('.elementor-image-box-title')),desc:S(b.querySelector('.elementor-image-box-description'))}));
    return {testimonial:{widget:S(tc),slide:S(slide),box:S(box),name:S(box.querySelector('h3')),role:S(box.querySelector('span')),quote:S(box.querySelector('p')),stars:S(box.querySelector('img')),photo:S(slide.querySelector('.elementor-testimonial__image img')),footer:S(slide.querySelector('.elementor-testimonial__footer')),perView:[...tc.querySelectorAll('.swiper-slide')].filter(s=>{const r=s.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.width>0}).length},imageBoxes:ib}})()`);
}
for (const width of [1440, 375]) {
  await open('/pricing/', width);
  out[`pricing@${width}`] = await ev(`(()=>{${HELP}
    const boxes=[...document.querySelectorAll('.elementor-widget-icon-box')].filter(vis).slice(0,2);
    return {iconBoxes:boxes.map(b=>({widget:S(b),card:S(b.closest('.e-con')),icon:S(b.querySelector('.elementor-icon')),svg:S(b.querySelector('svg')),title:S(b.querySelector('.elementor-icon-box-title')),desc:S(b.querySelector('.elementor-icon-box-description'))}))}})()`);
}
writeFileSync(`${OUT}/measurements/shared-sections.json`, JSON.stringify(out, null, 1));
console.log(Object.keys(out).join(', '));
ws.close(); chrome.kill(); process.exit(0);
