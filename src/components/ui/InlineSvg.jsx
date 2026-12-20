/*
 * Renders reference SVG markup imported with `?raw` from src/assets/icons/ (trusted, build-time local files only:
 * extracted from the reference header/footer, see icons/SOURCES.md). Inline so CSS can recolour paths
 * (logo theme fills, menu icon hover classes `icon-ink` / `icon-reveal`).
 */
export default function InlineSvg({ svg, className = '', label }) {
  return (
    <span
      className={`inline-flex shrink-0 [&>svg]:size-full ${className}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      // Static, local, reference-derived SVG files only (never user content).
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
