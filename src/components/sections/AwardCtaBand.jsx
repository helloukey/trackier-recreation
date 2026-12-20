import Button from '../ui/Button.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';
import ctaArrow from '../../assets/icons/perf-cta-arrow.svg?raw';
import CtaBand from './CtaBand.jsx';

/*
 * Mint award CTA (Home "Curious to See…", Performance "Tap Every User Attribution…"): split headline 42px (400 +
 * 700 line), the 4 G2 badges, a green button with arrow, and the dashboard-and-person art. Measured band 469px @1440
 * on Home, 410px on Performance (`height`), 524px @375.
 */
const HEIGHTS = { home: 'min-h-[524px] md:min-h-[469px]', performance: 'min-h-[390px] md:min-h-[410px]' };

/** @param {{ id: string, height: keyof typeof HEIGHTS, content: { lead: string, strong: string, badges: object[], cta: { label: string, href: string }, visual: object } }} props */
export default function AwardCtaBand({ id, height, content }) {
  const { lead, strong, badges, cta, visual } = content;
  const titleId = `${id}-title`;
  return (
    <CtaBand id={id} tone="mint" labelledBy={titleId} className={`my-5 grid items-center gap-3 px-5 py-4 md:gap-5 md:py-6 md:grid-cols-[1fr_45%] lg:grid-cols-[1fr_560px] lg:gap-8 lg:px-[60px] lg:py-10 ${HEIGHTS[height]}`}>
      <div>
        <h2 id={titleId} className="text-split-headline-sm text-midnight-navy md:text-split-headline">
          {lead}
          <br />
          <strong className="font-bold">{strong}</strong>
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3 md:mt-6">
          {badges.map((b) => (
            <li key={b.alt}>
              <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" className="h-12 w-auto md:h-[70px] lg:h-[90px]" />
            </li>
          ))}
        </ul>
        <Button variant="green" href={cta.href} className="mt-5 inline-flex items-center gap-2 md:mt-8">
          {cta.label}
          {/* The reference's own arrow icon (inline SVG), not a text glyph. */}
          <InlineSvg svg={ctaArrow} className="icon-current size-4 [&_polygon]:fill-current" />
        </Button>
      </div>
      <img src={visual.src} alt="" aria-hidden="true" width={visual.width} height={visual.height} loading="lazy" decoding="async" className="h-auto w-full" />
    </CtaBand>
  );
}
