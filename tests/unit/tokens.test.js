// Gate G1 (tasks T009): every DESIGN.md frontmatter token exists in src/styles/tokens.css with the identical value.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';

const design = parse(readFileSync('DESIGN.md', 'utf8').split(/^---$/m)[1]);
const css = readFileSync('src/styles/tokens.css', 'utf8');
const decl = (name) => {
  const m = css.match(new RegExp(`${name.replace(/[-]/g, '\\-')}:\\s*([^;]+);`));
  return m ? m[1].trim() : undefined;
};
const norm = (v) => String(v).trim().toLowerCase();

describe('design tokens match DESIGN.md', () => {
  it.each(Object.entries(design.colors))('colour %s', (slug, value) => {
    expect(norm(decl(`--color-${slug}`))).toBe(norm(value));
  });

  it.each(Object.entries(design.typography))('type role %s', (role, t) => {
    expect(decl(`--text-${role}`)).toBe(t.fontSize);
    expect(Number(decl(`--text-${role}--font-weight`))).toBe(t.fontWeight);
    if (t.lineHeight !== undefined) expect(Number(decl(`--text-${role}--line-height`))).toBe(t.lineHeight);
    if (t.letterSpacing !== undefined) expect(decl(`--text-${role}--letter-spacing`)).toBe(t.letterSpacing);
    expect(t.fontFamily.startsWith('Figtree')).toBe(true);
  });

  it('font family uses Figtree with the metric-matched fallback', () => {
    expect(decl('--font-sans')).toMatch(/^"Figtree", "Figtree Fallback"/);
  });

  it.each(Object.entries(design.rounded))('radius %s', (k, v) => {
    expect(decl(`--radius-${k}`)).toBe(v);
  });

  it.each(Object.entries(design.spacing))('spacing %s', (k, v) => {
    const name = k === 'container' ? '--container-site' : k === 'container-narrow' ? '--container-narrow' : `--spacing-${k}`;
    expect(decl(name)).toBe(v);
  });

  it('breakpoints are the measured reference switch points (≤767 mobile, ≤1024 tablet)', () => {
    expect(decl('--breakpoint-md')).toBe('768px');
    expect(decl('--breakpoint-lg')).toBe('1025px');
  });

  it('no Tailwind default palette leaks through', () => {
    expect(css).toMatch(/--color-\*:\s*initial;/);
  });
});
