// In-page measurement used by capture-recreation.mjs and tests/visual/visual.spec.js.
// Self-contained (serialised into the page by Playwright's page.evaluate).

/** Geometry of every [data-section], plus visible headings and paragraphs with their computed type. */
export function measurePage() {
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const type = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      text: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60),
      tag: el.tagName.toLowerCase(),
      size: s.fontSize,
      weight: s.fontWeight,
      lh: s.lineHeight,
      color: s.color,
      y: Math.round(r.top + scrollY),
    };
  };
  const sections = [...document.querySelectorAll('main [data-section]')]
    .filter((el) => !el.parentElement.closest('[data-section]'))
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { id: el.dataset.section, y: Math.round(r.top + scrollY), h: Math.round(r.height), visible: visible(el) };
    });
  return {
    url: location.pathname,
    vw: innerWidth,
    docH: document.documentElement.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth,
    sections,
    headings: [...document.querySelectorAll('h1,h2,h3,h4')].filter(visible).slice(0, 80).map(type),
    paras: [...document.querySelectorAll('main p')].filter(visible).slice(0, 40).map(type),
  };
}

/** Normalise heading/paragraph text for matching reference ↔ recreation (quotes, dashes, NBSP, case, spacing). */
export function normText(t = '') {
  return t
    .normalize('NFKC')
    .replace(/[\u2018\u2019\u201B]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2010-\u2015]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
