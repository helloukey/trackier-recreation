/*
 * Page section root. Every section carries `data-section="<page>.<section>"` so visual verification can compare its
 * height with the reference (contracts/visual-verification.md, section-map.json).
 * spacing: `padded` = section-y 70px (50px at ≤767px); `flush` = spacing comes from content (many reference sections).
 * tone: background from tokens only (DESIGN.md "Tint, Don't Shade").
 */
const SPACING = {
  padded: 'py-section-y-mobile md:py-section-y',
  flush: '',
};
const TONES = {
  white: 'bg-white',
  navy: 'bg-hero-navy text-white',
  mint: 'bg-mint-wash',
  ice: 'bg-ice-blue',
  transparent: '',
};

/**
 * @param {{ id: string, spacing?: keyof typeof SPACING, tone?: keyof typeof TONES, as?: string,
 *           labelledBy?: string, className?: string, children: React.ReactNode }} props
 */
export default function Section({ id, spacing = 'flush', tone = 'transparent', as: Tag = 'section', labelledBy, className = '', children }) {
  return (
    <Tag data-section={id} aria-labelledby={labelledBy} className={`relative ${SPACING[spacing]} ${TONES[tone]} ${className}`}>
      {children}
    </Tag>
  );
}
