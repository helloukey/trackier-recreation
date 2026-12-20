/*
 * Small outlined label above a hero H1 (e.g. "Partner Marketing Platform").
 * Impeccable's craft floor bans eyebrows by default; the reference uses them on every hero, so the
 * fidelity rule (CLAUDE.md: source fidelity first) keeps them. Measured in computed.json.
 */
const TONES = {
  // Home: white 18/600 text, 1px signal-green border, 10px padding (16px text at ≤767px)
  onDark: 'text-button-sm md:text-button font-semibold text-white p-2.5',
  // Request Demo "Book A Demo": hero-navy 18/600 text
  onLight: 'text-button-sm md:text-button font-semibold text-hero-navy p-2.5',
  // Performance "Performance Marketing Software": black 18/500 text, 8px 10px padding
  onLightCompact: 'text-button-sm md:text-button font-medium text-black px-2.5 py-2',
};

/** @param {{ tone: keyof typeof TONES, as?: 'p'|'span', children: React.ReactNode, className?: string }} props */
export default function Eyebrow({ tone, as: Tag = 'p', className = '', children }) {
  return (
    <Tag className={`inline-block rounded-button border border-signal-green leading-none ${TONES[tone]} ${className}`}>
      {children}
    </Tag>
  );
}
