import Carousel from '../ui/Carousel.jsx';
import Picture from '../ui/Picture.jsx';
import { RATING_STARS } from '../../data/testimonials.js';

/*
 * Testimonials (T028, FR-023). Two reference orientations, explicit (not a boolean):
 * - `horizontal` (Performance, Request Demo; shared-sections.json): cards 395px, 3 per view (1 at ≤767px), 35px apart;
 *   white, 1px #E0E0E0 border, 10px radius, 20px padding; photo 76px (50px mobile) left; name 14/16.8 700,
 *   role 14/21 400, quote 12/18 500 quote-gray, 5-star graphic. Autoplay 3000ms / 500ms, loop.
 * - `vertical` (Home "Accolades & Appreciations"): 3 visible, 5000ms / 300ms, dot navigation on the left.
 *   Card styling for the vertical variant is tuned against the reference in T041 (page work).
 */
function HorizontalCard({ t }) {
  return (
    <article className="flex h-full gap-5 rounded-tag border border-card-border bg-white p-5">
      {t.photo ? <Picture image={t.photo} className="size-[50px] shrink-0 object-contain md:size-[76px]" /> : null}
      <div className="min-w-0 lg:pt-[25px]">
        <h3 className="text-[14px] leading-[16.8px] font-bold text-black">{t.name}</h3>
        <p className="mt-1 text-[14px] leading-[21px] font-normal text-black">{t.role}</p>
        <img src={RATING_STARS.src} alt={RATING_STARS.alt} width={RATING_STARS.width} height={RATING_STARS.height} loading="lazy" decoding="async" className="mt-1 h-3.5 w-auto" />
        <blockquote className="mt-2 text-[12px] leading-[18px] font-medium text-quote-gray">“{t.quote}”</blockquote>
      </div>
    </article>
  );
}

function VerticalCard({ t }) {
  return (
    <figure className="h-full rounded-button bg-footer-ink p-5 text-white">
      <blockquote className="text-body-lg-sm text-justify">{t.quote}</blockquote>
      <figcaption className="mt-1 text-body-lg-sm font-semibold text-sunflower">{t.attribution}</figcaption>
    </figure>
  );
}

const ORIENTATION = {
  horizontal: { axis: 'x', autoplayMs: 3000, speedMs: 500, perView: { base: 1, md: 2, lg: 3 }, Card: HorizontalCard, slide: 'px-[17.5px]' },
  vertical: { axis: 'y', autoplayMs: 5000, speedMs: 300, perView: { base: 3 }, Card: VerticalCard, slide: 'py-2' },
};

/**
 * `perView` overrides the orientation's slides-per-view where a page differs (Request Demo shows one wide card at 768).
 * @param {{ testimonials: object[], orientation: keyof typeof ORIENTATION, perView?: { base: number, md?: number, lg?: number }, label?: string, viewportClassName?: string, className?: string }} props
 */
export default function TestimonialCarousel({ testimonials, orientation, perView, label = 'Testimonials', viewportClassName = '', className = '' }) {
  const o = ORIENTATION[orientation];
  const { Card } = o;
  return (
    <Carousel label={label} axis={o.axis} autoplayMs={o.autoplayMs} speedMs={o.speedMs} perView={perView ?? o.perView} className={className}>
      <div className={orientation === 'vertical' ? 'flex gap-6' : ''}>
        {orientation === 'vertical' ? (
          <Carousel.Dots className="hidden flex-col justify-center gap-[23px] lg:flex" dotClassName={(on) => `size-3 rounded-round ${on ? 'bg-sunflower' : 'bg-white/30'}`} />
        ) : null}
        <Carousel.Viewport className={`flex-1 ${viewportClassName}`}>
          {testimonials.map((t, i) => (
            <Carousel.Slide key={t.id} index={i} total={testimonials.length} className={o.slide}>
              <Card t={t} />
            </Carousel.Slide>
          ))}
        </Carousel.Viewport>
      </div>
    </Carousel>
  );
}
