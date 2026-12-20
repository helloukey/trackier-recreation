import Grid from '../ui/Grid.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';
import Picture from '../ui/Picture.jsx';
import RichText from '../ui/RichText.jsx';
import Reveal from '../ui/Reveal.jsx';

/*
 * Feature grid (T031), two measured item kinds (shared-sections.json), explicit variant:
 * - `iconBox` (Pricing, 12 items, 2 columns): #F3FAF9 card, 20px radius, 60px padding (20px ≤767px); 80px tile
 *   (55px mobile) tinted signal-green 20%, 12px radius; title 28/33.6 700 midnight-navy (20/24 mobile);
 *   description 24/29 400 footer-ink (computed.json).
 * - `imageBox` (Performance, 6 items, 3 columns): centred; 79px image (63px mobile); title 26/31.2 600 royal-ink;
 *   description 18/27 600 desc-gray. Hover: 5px radius + 0 0 23px 7px rgba(0,0,0,.1) (states.json).
 */
function IconBox({ item }) {
  return (
    <article className="h-full rounded-[20px] bg-pricing-card px-5 py-[43px] md:px-5 md:py-[80px] md:text-center lg:p-[60px] lg:text-left">
      <div className="flex items-center gap-5 md:flex-col md:gap-3 lg:flex-row lg:gap-5">
        <span className="flex size-[55px] shrink-0 items-center justify-center rounded-[12px] bg-signal-green/20 p-3.5 md:size-10 md:p-2 lg:size-20 lg:p-[15px]">
          {/* Pricing ships the reference's inline SVG icons (raw strings); image icons stay supported. */}
          {typeof item.icon === 'string' ? <InlineSvg svg={item.icon} className="size-full" /> : <Picture image={item.icon} className="size-full object-contain" />}
        </span>
        <h3 className="text-[20px] leading-6 font-bold text-midnight-navy md:text-[18px] lg:text-title-lg">{item.title}</h3>
      </div>
      <RichText parts={Array.isArray(item.body) ? item.body : [item.body]} className="mt-5 text-body-lg-sm text-footer-ink md:mt-3 md:text-[14px] md:leading-[21px] lg:mt-5 lg:text-[24px] lg:leading-[29px] lg:font-normal" />
    </article>
  );
}

function ImageBox({ item }) {
  return (
    <article className="h-full rounded-button p-2.5 text-center transition-shadow duration-(--duration-button) hover:shadow-[0_0_23px_7px_rgba(0,0,0,0.1)]">
      <Picture image={item.image} className="mx-auto size-[63px] object-contain md:size-10 lg:size-[79px]" />
      <h3 className="mt-4 text-title text-[26px] leading-[31.2px] font-semibold text-royal-ink">{item.title}</h3>
      <p className="mt-3 text-body font-semibold text-desc-gray">{item.body}</p>
    </article>
  );
}

const KINDS = {
  iconBox: { Item: IconBox, columns: { base: 1, md: 2 }, gap: 'cards' },
  imageBox: { Item: ImageBox, columns: { base: 1, md: 3 }, gap: 'cards' }, // 3 columns from 768 (reference performance@768)
};

/** @param {{ kind: keyof typeof KINDS, items: object[], reveal?: 'fadeInUp'|'none', className?: string }} props */
export default function FeatureGrid({ kind, items, reveal = 'none', className = '' }) {
  const { Item, columns, gap } = KINDS[kind];
  return (
    <Grid columns={columns} gap={gap} className={className}>
      {items.map((item, i) =>
        reveal === 'fadeInUp' ? (
          <Reveal key={item.title} effect="fadeInUp" delay={[0, 150, 300, 450][i % 4]}>
            <Item item={item} />
          </Reveal>
        ) : (
          <Item key={item.title} item={item} />
        ),
      )}
    </Grid>
  );
}
