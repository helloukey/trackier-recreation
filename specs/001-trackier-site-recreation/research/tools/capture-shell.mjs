// Capture the reference header, menus, footer and dialog overlay geometry + computed styles (hover/click only).
// Usage: node capture-shell.mjs <referenceDir>  → <referenceDir>/measurements/shell.json + states/shell-*.png
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = process.argv[2]; mkdirSync(`${OUT}/states`, { recursive: true });
const PORT = 9347;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${process.env.TMPDIR || '/tmp'}/chrome-shell-profile`, '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((x) => x.type === 'page'); } catch { /* not ready */ } await sleep(250); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const listeners = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else listeners.forEach((f) => f(m)); });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await Promise.race([send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }), sleep(30000).then(() => null)]); return r?.result?.result?.value ?? { error: r?.result?.exceptionDetails?.exception?.description?.slice(0, 200) }; };
await send('Page.enable'); await send('Runtime.enable');
const DESK = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const IPH = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
async function open(path, width) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  await send('Emulation.setUserAgentOverride', { userAgent: width < 1024 ? IPH : DESK });
  const loaded = new Promise((r) => { const f = (m) => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(f), 1); r(); } }; listeners.push(f); });
  await send('Page.navigate', { url: `https://trackier.com${path}` }); await Promise.race([loaded, sleep(30000)]);
  for (let i = 0; i < 3; i++) await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5 + i, y: 890 });
  await sleep(3500);
}
const shot = async (name, clip) => { const s = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 } } : {}) }); writeFileSync(`${OUT}/states/${name}.png`, Buffer.from(s.result.data, 'base64')); };
const move = (x, y) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
const click = async (x, y) => { await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 }); await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 }); };

// Shared in-page helper: style + box summary.
const HELP = `const S=(e,extra=[])=>{if(!e)return null;const s=getComputedStyle(e);const r=e.getBoundingClientRect();const o={x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height),
 font:s.fontSize+'/'+s.lineHeight+' '+s.fontWeight,color:s.color,bg:s.backgroundColor,radius:s.borderRadius,border:s.border,pad:s.padding,gap:s.gap,shadow:s.boxShadow,transition:s.transition.slice(0,80),opacity:s.opacity,fill:s.fill};for(const k of extra)o[k]=s[k];return o};
 const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};`;
const result = { capturedAt: '2026-12-20', header: {}, menus: {}, mobile: {}, footer: {}, dialog: null, chatFab: null };

// ---------- Desktop header (dark + light theme) ----------
for (const [theme, path] of [['onDark', '/'], ['onLight', '/performance-marketing-software/']]) {
  for (const width of [1440, 1280, 1025]) {
    await open(path, width);
    result.header[`${theme}@${width}`] = await ev(`(()=>{${HELP}
      const hd=document.querySelector('.elementor-location-header');const inner=hd.querySelector('.e-con-inner')||hd;
      const logo=hd.querySelector('svg.main-icon-trackier-logo-black')||hd.querySelector('svg');
      const titles=[...hd.querySelectorAll('.e-n-menu-title')].filter(vis).map(x=>({text:x.innerText.trim().split('\\n')[0],...S(x),caret:S(x.querySelector('.e-n-menu-dropdown-icon svg'))}));
      const btns=[...hd.querySelectorAll('a.elementor-button')].filter(vis).map(a=>({text:a.innerText.trim(),...S(a)}));
      return {header:S(hd,['position','zIndex']),inner:S(inner),logo:{...S(logo),fillPaths:[...new Set([...logo.querySelectorAll('path')].map(p=>getComputedStyle(p).fill))].slice(0,4)},titles,buttons:btns}})()`);
    if (width === 1440) await shot(`shell-header-${theme}@1440`, { x: 0, y: 0, width: 1440, height: 100 });
  }
  // Light-theme Free Trial hover (not measured before)
  if (theme === 'onLight') {
    const c = await ev(`(()=>{const a=[...document.querySelectorAll('.elementor-location-header a.elementor-button')].find(a=>/Free Trial/.test(a.innerText));const r=a.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
    await move(c.x, c.y); await sleep(800);
    result.header.onLightFreeTrialHover = await ev(`(()=>{${HELP} return S([...document.querySelectorAll('.elementor-location-header a.elementor-button')].find(a=>/Free Trial/.test(a.innerText)))})()`);
    const d = await ev(`(()=>{const a=[...document.querySelectorAll('.elementor-location-header a.elementor-button')].find(a=>/Request Demo/.test(a.innerText));const r=a.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
    await move(d.x, d.y); await sleep(800);
    result.header.onLightRequestDemoHover = await ev(`(()=>{${HELP} return S([...document.querySelectorAll('.elementor-location-header a.elementor-button')].find(a=>/Request Demo/.test(a.innerText)))})()`);
    await move(700, 880);
  }
}

// ---------- Desktop menus: open by hover, measure panel + item + item-hover ----------
await open('/', 1440);
for (const label of ['Platform', 'Resources', 'Why Trackier']) {
  const c = await ev(`(()=>{const t=[...document.querySelectorAll('.e-n-menu-title')].find(x=>x.getBoundingClientRect().width>0&&x.innerText.trim().startsWith(${JSON.stringify(label)}));const r=t.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
  await move(c.x, c.y); await sleep(1000);
  const m = await ev(`(()=>{${HELP}
    const panel=[...document.querySelectorAll('.e-n-menu-content > .e-con')].find(x=>getComputedStyle(x).display!=='none'&&x.getBoundingClientRect().height>0);
    if(!panel) return null;
    const boxes=[...panel.querySelectorAll('.e-con, .e-con-inner')].filter(vis).filter(e=>{const s=getComputedStyle(e);return s.backgroundColor!=='rgba(0, 0, 0, 0)'||s.borderRadius!=='0px'||s.boxShadow!=='none'}).slice(0,8).map(e=>S(e));
    const groups=[...panel.querySelectorAll('.elementor-heading-title')].filter(vis).map(h=>({text:h.innerText.trim(),...S(h)}));
    const items=[...panel.querySelectorAll('a')].filter(vis).map(a=>{const svg=a.querySelector('svg');const tile=svg?svg.parentElement:null;const txt=[...a.querySelectorAll('*')].find(n=>n.children.length===0&&n.innerText&&n.innerText.trim().length>2);
      return {text:a.innerText.trim().replace(/\\s+/g,' '),href:a.getAttribute('href'),link:S(a),tile:S(tile),tileParent:S(tile&&tile.parentElement),icon:S(svg),label:S(txt)}});
    const trigger=[...document.querySelectorAll('.e-n-menu-title')].find(x=>x.innerText.trim().startsWith(${JSON.stringify(label)}));
    return {panel:S(panel,['zIndex','position']),boxes,groups,items,trigger:S(trigger),triggerText:S(trigger.querySelector('.e-n-menu-title-text'))}})()`);
  result.menus[label] = m;
  await shot(`shell-menu-${label.toLowerCase().replace(/ /g, '-')}@1440`, { x: 0, y: 0, width: 1440, height: 700 });
  // hover the second item to capture item hover state
  if (m && m.items && m.items[1]) {
    const it = m.items[1].link; await move(it.x + 20, it.y + it.h / 2); await sleep(700);
    result.menus[label].itemHover = await ev(`(()=>{${HELP} const a=document.elementFromPoint(${it.x + 20},${it.y + Math.round(it.h / 2)}).closest('a'); const svg=a.querySelector('svg'); const txt=[...a.querySelectorAll('*')].find(n=>n.children.length===0&&n.innerText&&n.innerText.trim().length>2);
      return {text:a.innerText.trim(),link:S(a),tile:S(svg&&svg.parentElement),icon:S(svg),iconPathFill:svg?getComputedStyle(svg.querySelector('path')).fill:null,label:S(txt)}})()`);
    await shot(`shell-menu-${label.toLowerCase().replace(/ /g, '-')}-item-hover@1440`, { x: Math.max(0, it.x - 20), y: Math.max(0, it.y - 20), width: 420, height: it.h + 40 });
  }
  await move(720, 880); await sleep(800);
}

// ---------- Mobile nav (375 and 768): toggle, panel, expanded group ----------
for (const width of [375, 768]) {
  await open('/', width);
  const closed = await ev(`(()=>{${HELP} const hd=document.querySelector('.elementor-location-header');const tg=hd.querySelector('.e-n-menu-toggle');const logo=hd.querySelector('svg');
    return {header:S(hd),logo:S(logo),toggle:S(tg),toggleIcon:S(tg.querySelector('svg')),buttonsVisible:[...hd.querySelectorAll('a.elementor-button')].filter(vis).map(a=>a.innerText.trim())}})()`);
  const tg = closed.toggle; await click(tg.x + tg.w / 2, tg.y + tg.h / 2); await sleep(900);
  const openState = await ev(`(()=>{${HELP} const hd=document.querySelector('.elementor-location-header');const list=hd.querySelector('.e-n-menu-heading');
    return {list:S(list),wrapper:S(hd.querySelector('.e-n-menu-wrapper')),items:[...hd.querySelectorAll('.e-n-menu-title')].filter(vis).map(x=>({text:x.innerText.trim().split('\\n')[0],...S(x),text_:S(x.querySelector('.e-n-menu-title-text'))})),toggleExpanded:hd.querySelector('.e-n-menu-toggle').getAttribute('aria-expanded'),bodyOverflow:getComputedStyle(document.body).overflow}})()`);
  await shot(`shell-mobile-open@${width}`);
  const first = openState.items[0]; await click(first.x + 30, first.y + first.h / 2); await sleep(900);
  const expanded = await ev(`(()=>{${HELP} const c=[...document.querySelectorAll('.e-n-menu-content > .e-con')].find(x=>getComputedStyle(x).display!=='none'&&x.getBoundingClientRect().height>0);
    return {panel:S(c),groups:[...c.querySelectorAll('.elementor-heading-title')].filter(vis).map(h=>({text:h.innerText.trim(),...S(h)})),items:[...c.querySelectorAll('a')].filter(vis).slice(0,4).map(a=>({text:a.innerText.trim().replace(/\\s+/g,' '),link:S(a),tile:S(a.querySelector('svg')?.parentElement),label:S([...a.querySelectorAll('*')].find(n=>n.children.length===0&&n.innerText&&n.innerText.trim().length>2))})),trigger:S(document.querySelector('.e-n-menu-title'))}})()`);
  await shot(`shell-mobile-platform@${width}`);
  result.mobile[width] = { closed, open: openState, expanded };
}

// ---------- Footer (1440, 768, 375) ----------
for (const width of [1440, 768, 375]) {
  await open('/', width);
  await ev(`document.querySelector('.elementor-location-footer').scrollIntoView()`); await sleep(800);
  result.footer[width] = await ev(`(()=>{${HELP} const f=document.querySelector('.elementor-location-footer');const fr=f.getBoundingClientRect();
    const rel=(o)=>o&&({...o,y:o.y-Math.round(fr.top)});
    const logo=f.querySelector('img[alt="Trackier Logo"]');
    const social=[...f.querySelectorAll('.elementor-social-icon')].filter(vis).map(a=>({label:a.innerText.trim()||a.getAttribute('aria-label')||a.querySelector('.elementor-screen-only')?.innerText,...rel(S(a)),icon:rel(S(a.querySelector('svg')))}));
    const headings=[...f.querySelectorAll('h4')].filter(vis).map(h=>({text:h.innerText.trim(),...rel(S(h))}));
    const links=[...f.querySelectorAll('a')].filter(vis).filter(a=>!a.classList.contains('elementor-social-icon')).map(a=>({text:a.innerText.trim(),href:a.getAttribute('href'),target:a.getAttribute('target'),...rel(S(a))}));
    const badges=[...f.querySelectorAll('img')].filter(vis).filter(i=>i.alt!=='Trackier Logo').map(i=>({alt:i.alt,...rel(S(i))}));
    const dividers=[...f.querySelectorAll('.elementor-divider-separator, hr')].filter(vis).map(d=>rel(S(d,['borderTop'])));
    const copyright=[...f.querySelectorAll('*')].find(n=>n.children.length===0&&/CloudStuff/.test(n.textContent));
    return {footer:{...S(f),top:Math.round(fr.top)},inner:rel(S(f.querySelector('.e-con-inner'))),logo:rel(S(logo)),social,headings,links,badges,dividers,copyright:rel(S(copyright))}})()`);
  await shot(`shell-footer@${width}`, null);
}

// ---------- Footer link hover ----------
await open('/', 1440);
await ev(`document.querySelector('.elementor-location-footer').scrollIntoView()`); await sleep(800);
const fl = await ev(`(()=>{const a=[...document.querySelectorAll('.elementor-location-footer a')].find(a=>a.innerText.trim()==='Who We Are');const r=a.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
const before = await ev(`(()=>{const a=[...document.querySelectorAll('.elementor-location-footer a')].find(a=>a.innerText.trim()==='Who We Are');const s=getComputedStyle(a);return {color:s.color,dec:s.textDecorationLine}})()`);
await move(fl.x, fl.y); await sleep(700);
const after = await ev(`(()=>{const a=[...document.querySelectorAll('.elementor-location-footer a')].find(a=>a.innerText.trim()==='Who We Are');const s=getComputedStyle(a);const inner=a.querySelector('*');return {color:s.color,dec:s.textDecorationLine,innerColor:inner?getComputedStyle(inner).color:null}})()`);
const so = await ev(`(()=>{const a=document.querySelector('.elementor-location-footer .elementor-social-icon');const r=a.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,before:getComputedStyle(a).backgroundColor}})()`);
await move(so.x, so.y); await sleep(700);
const soAfter = await ev(`(()=>{const a=document.querySelector('.elementor-location-footer .elementor-social-icon');return {bg:getComputedStyle(a).backgroundColor,icon:getComputedStyle(a.querySelector('svg')).fill}})()`);
result.footer.hover = { link: { before, after }, social: { before: so.before, after: soAfter } };

// ---------- Dialog overlay + chat FAB ----------
await open('/', 1440);
result.chatFab = await ev(`(()=>{${HELP} const a=document.querySelector('a[href="#trackier-contact-form"]');return {...S(a,['position','right','bottom']),parent:S(a.closest('.elementor-element'),['position','right','bottom','zIndex'])}})()`);
const fab = result.chatFab; await click(fab.x + fab.w / 2, fab.y + fab.h / 2); await sleep(2500);
result.dialog = await ev(`(()=>{${HELP} const m=document.querySelector('.elementor-popup-modal');if(!m)return null;const msg=m.querySelector('.dialog-message, .dialog-widget-content');
  return {overlay:S(m),overlayBg:getComputedStyle(m).backgroundColor,box:S(m.querySelector('.dialog-widget-content')),close:S(m.querySelector('.dialog-close-button')),closeIcon:S(m.querySelector('.dialog-close-button svg, .dialog-close-button i'))}})()`);
await shot('shell-dialog@1440');

writeFileSync(`${OUT}/measurements/shell.json`, JSON.stringify(result, null, 1));
console.log('header', Object.keys(result.header).join(','), '| menus', Object.keys(result.menus).join(','), '| mobile', Object.keys(result.mobile).join(','), '| footer', Object.keys(result.footer).join(','), '| dialog', !!result.dialog);
ws.close(); chrome.kill(); process.exit(0);
