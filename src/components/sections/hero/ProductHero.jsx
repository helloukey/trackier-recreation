import Container from '../../ui/Container.jsx';

/*
 * Product-page hero (T047). The three product heroes differ in background, eyebrow, title colouring and CTAs, so the
 * composition is slots (vercel-composition-patterns: children over booleans): `surface` picks the measured backdrop,
 * the page passes its eyebrow / title / copy / actions as `children` and its art as `visual`.
 * Measured (computed.json @1440): eyebrow y143 (60px below the header), H1 62/68.2 700 heading-ink at y199, copy
 * 20/30 500 justified (733px Performance, 640px Affiliate Platform), CTAs 42px tall, art right-aligned.
 */
const SURFACES = {
  // Performance: linear-gradient(90deg, #fff 14%, rgba(175,255,235,.49) 100%), 780px
  mintGradient: 'bg-[linear-gradient(90deg,var(--color-white)_14%,var(--color-perf-hero-mint)_100%)] lg:min-h-[780px]',
  // Affiliate Tracking: the same gradient, 557px
  mintGradientShort: 'bg-[linear-gradient(90deg,var(--color-white)_14%,var(--color-perf-hero-mint)_100%)] md:py-[46px] lg:min-h-[557px] lg:py-0',
  // Affiliate Platform: #FFEBF0, 540px
  pink: 'bg-ap-hero-pink md:py-[46px] lg:min-h-[540px] lg:py-0',
};

// Measured copy-column widths at 1440.
const COPY = {
  wide: 'lg:grid-cols-[733px_1fr]', // Performance
  narrow: 'lg:grid-cols-[640px_1fr]', // Affiliate Platform
};

/** @param {{ id: string, surface: keyof typeof SURFACES, copy: keyof typeof COPY, visual: React.ReactNode, children: React.ReactNode }} props */
export default function ProductHero({ id, surface, copy, visual, children }) {
  return (
    <section data-section={id} aria-labelledby={`${id}-title`} className={`flex items-center ${SURFACES[surface]}`}>
      <Container className={`grid w-full items-center gap-10 py-10 lg:gap-12 lg:py-[50px] ${COPY[copy]}`}>
        <div>{children}</div>
        <div className="flex justify-center lg:justify-end">{visual}</div>
      </Container>
    </section>
  );
}
