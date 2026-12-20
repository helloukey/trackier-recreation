// Link rules (contracts/routes.md, spec FR-010–FR-012). Single source of truth for how any reference href renders.

/** Canonical in-scope routes (trailing slash, mirroring the reference paths). */
export const IN_SCOPE_ROUTES = [
  '/',
  '/performance-marketing-software/',
  '/affiliate-tracking-software/',
  '/affiliate-marketing-platform/',
  '/pricing/',
  '/about-us/',
  '/request-demo/',
];

const REFERENCE_ORIGIN = 'https://trackier.com';
const REFERENCE_HOSTS = new Set(['trackier.com', 'www.trackier.com']);
const withSlash = (path) => (path.endsWith('/') ? path : `${path}/`);

/**
 * @typedef {{ kind: 'internal', href: string }
 *   | { kind: 'reference', href: string, newTab: false }
 *   | { kind: 'third-party', href: string, newTab: boolean }
 *   | { kind: 'anchor', href: string }} ResolvedLink
 */

/**
 * Resolve a reference href into how the recreation renders it.
 * - In-scope trackier paths (any slash/host variant) → internal route.
 * - Other trackier.com paths → the same page on trackier.com, same tab (as the reference: 85/85 links).
 * - Anything else → third-party; opens in a new tab only when the reference does (`options.newTab`).
 * @param {string} href
 * @param {{ newTab?: boolean }} [options]
 * @returns {ResolvedLink}
 */
export function resolveLink(href, options = {}) {
  if (typeof href !== 'string' || href.trim() === '' || href.trim() === '#' || /^javascript:/i.test(href.trim())) {
    throw new Error(`Forbidden link target "${href}" (contracts/routes.md)`);
  }
  const raw = href.trim();
  if (raw.startsWith('#')) return { kind: 'anchor', href: raw };
  if (/^(mailto|tel):/i.test(raw)) return { kind: 'third-party', href: raw, newTab: false };

  let url;
  try {
    url = new URL(raw, `${REFERENCE_ORIGIN}/`);
  } catch {
    throw new Error(`Unparseable link target "${href}"`);
  }
  const isReference = REFERENCE_HOSTS.has(url.hostname);
  if (!isReference) return { kind: 'third-party', href: url.href, newTab: Boolean(options.newTab) };

  if (url.pathname.startsWith('/wp-')) throw new Error(`Asset path "${href}" must be imported locally (FR-045)`);
  const canonical = url.pathname === '/' ? '/' : withSlash(url.pathname);
  if (IN_SCOPE_ROUTES.includes(canonical)) return { kind: 'internal', href: canonical + url.search + url.hash };
  return { kind: 'reference', href: `${REFERENCE_ORIGIN}${url.pathname}${url.search}${url.hash}`, newTab: false };
}
