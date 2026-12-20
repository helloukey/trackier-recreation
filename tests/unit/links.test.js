import { describe, expect, it } from 'vitest';
import { resolveLink } from '../../src/lib/links.js';

describe('resolveLink (contracts/routes.md)', () => {
  it.each([
    ['/request-demo', '/request-demo/'],
    ['/request-demo/', '/request-demo/'],
    ['/pricing', '/pricing/'],
    ['https://trackier.com/affiliate-tracking-software/', '/affiliate-tracking-software/'],
    ['https://trackier.com/', '/'],
  ])('%s → internal %s', (href, expected) => {
    expect(resolveLink(href)).toEqual({ kind: 'internal', href: expected });
  });

  it('out-of-scope trackier paths open trackier.com in the same tab', () => {
    expect(resolveLink('/contact-us')).toEqual({ kind: 'reference', href: 'https://trackier.com/contact-us', newTab: false });
    expect(resolveLink('/free-trial/')).toEqual({ kind: 'reference', href: 'https://trackier.com/free-trial/', newTab: false });
  });

  it('third-party links open in a new tab only where the reference does', () => {
    expect(resolveLink('https://www.linkedin.com/company/trackier/', { newTab: true })).toMatchObject({ kind: 'third-party', newTab: true });
    expect(resolveLink('https://www.youtube.com/@wearetrackier')).toMatchObject({ kind: 'third-party', newTab: false });
    expect(resolveLink('https://help.trackier.com/en/', { newTab: true })).toMatchObject({ kind: 'third-party', newTab: true });
  });

  it.each(['#', '', 'javascript:void(0)'])('forbids %j', (href) => {
    expect(() => resolveLink(href)).toThrow();
  });

  it('forbids hotlinking reference assets (FR-045)', () => {
    expect(() => resolveLink('https://trackier.com/wp-content/uploads/x.png')).toThrow();
  });

  it('keeps in-page anchors and contact schemes', () => {
    expect(resolveLink('#faq')).toEqual({ kind: 'anchor', href: '#faq' });
    expect(resolveLink('mailto:Support@trackier.com').kind).toBe('third-party');
  });
});
