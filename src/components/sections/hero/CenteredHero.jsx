import Container from '../../ui/Container.jsx';

/*
 * Centred navy hero (T030; shared by Pricing and About, so it lives in Foundational — /speckit-analyze M3).
 * Measured: H1 page-display 62px/700 white (36px at ≤767px), one accent span coloured per page
 * (Pricing "Your Prices." signal green; About "Partner Marketing" sunflower), optional subheading, and a
 * `children` slot under the copy (Pricing places its quote card there).
 */
const ACCENTS = {
  green: 'text-signal-green',
  sunflower: 'text-sunflower',
};

/**
 * @param {{ id: string, lead: string, accent: string, accentTone: keyof typeof ACCENTS, subheading?: React.ReactNode,
 *           className?: string, children?: React.ReactNode }} props
 */
export default function CenteredHero({ id, lead, accent, accentTone, subheading, className = '', children }) {
  return (
    <section data-section={id} aria-labelledby={`${id}-title`} className={`bg-hero-navy text-white ${className}`}>
      <Container className="text-center">
        <h1 id={`${id}-title`} className="text-page-display-sm md:text-page-display">
          {lead} <span className={ACCENTS[accentTone]}>{accent}</span>
        </h1>
        {subheading ? <div className="mx-auto mt-4 max-w-4xl text-body-lg-sm md:text-body-lg">{subheading}</div> : null}
        {children}
      </Container>
    </section>
  );
}
