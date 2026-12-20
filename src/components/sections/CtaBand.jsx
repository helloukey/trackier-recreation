import Container from '../ui/Container.jsx';

/*
 * CTA band (T030): the reference's closing/conversion panels, composed per page via slots (vercel-composition-patterns:
 * children over render props). `tone` picks the measured background; layout and copy come from each page.
 * Used by: Home "Curious to See" (mint), Pricing "Still Comparing" (yellow), About "Join Us" (pink),
 * product-page CTA bands (navy / ice). Exact tints, radii and padding are verified per page at its G3 gate.
 */
const TONES = {
  mint: 'bg-mint-wash',
  ice: 'bg-ice-blue',
  navy: 'bg-hero-navy text-white',
  // Pale yellow / pink panels are measured during page work (Pricing T065, About T071); token-only until then.
  yellow: 'bg-ap-card-yellow', // #FFF9E3, Pricing "Still Comparing?" (pixel-measured)
  pink: 'bg-ap-hero-pink', // #FFEBF0, About "Join Us" (pixel-measured)
};

/** @param {{ id: string, tone: keyof typeof TONES, inset?: 'contained'|'fullBleed', labelledBy?: string, className?: string, children: React.ReactNode }} props */
export default function CtaBand({ id, tone, inset = 'contained', labelledBy, className = '', children }) {
  if (inset === 'fullBleed') {
    return (
      <section data-section={id} aria-labelledby={labelledBy} className={`${TONES[tone]} ${className}`}>
        <Container>{children}</Container>
      </section>
    );
  }
  return (
    <section data-section={id} aria-labelledby={labelledBy}>
      <Container>
        <div className={`relative overflow-hidden rounded-panel ${TONES[tone]} ${className}`}>{children}</div>
      </Container>
    </section>
  );
}
