import Container from '../ui/Container.jsx';
import TestimonialCarousel from './TestimonialCarousel.jsx';

/*
 * Accolades (T041), measured on home@1440: an inset navy card (615px band); "Accolades & Appreciations" showcase
 * headline 60/60 700 white (45px ≤767px); rating chips G2 4.7/5 · Capterra 4.3/5 · TrustRadius 8/10; 4 award
 * badges; hedgehog-and-grass art along the bottom edge; the vertical 16-quote carousel on the right (3 visible,
 * 5000/300, dots on the left; pauses on hover/focus and under reduced motion — ui/Carousel).
 */
export default function Accolades({ content, ratings, badges, testimonials }) {
  const { heading, grass } = content;
  return (
    <section data-section="home.accolades" aria-labelledby="home-accolades-title" className="py-5">
      <Container>
        <div className="relative overflow-hidden rounded-tag bg-hero-navy px-5 pt-10 pb-[60px] lg:h-[575px] lg:px-[60px] lg:pt-[60px] lg:pb-10">
          <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,500px)_1fr] lg:gap-16">
            <div>
              <h2 id="home-accolades-title" className="text-showcase-headline-sm text-white md:text-showcase-headline">
                {heading}
              </h2>
              <ul className="mt-8 inline-grid grid-cols-3 divide-x divide-white/40 rounded-button border border-white/60 text-center text-white">
                {ratings.map((r) => (
                  <li key={r.platform} className="px-5 py-2">
                    <p className="text-[20px] leading-6 font-bold">{r.score}</p>
                    <p className="text-[14px] leading-5">{r.platform}</p>
                  </li>
                ))}
              </ul>
              <ul className="mt-8 flex flex-wrap items-center gap-4">
                {badges.map((b) => (
                  <li key={b.alt}>
                    <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" className="h-[60px] w-auto" />
                  </li>
                ))}
              </ul>
            </div>
            <TestimonialCarousel testimonials={testimonials} orientation="vertical" label="What our customers say" viewportClassName="h-[170px] lg:h-[400px]" />
          </div>
          <img src={grass.src} alt="" aria-hidden="true" width={grass.width} height={grass.height} loading="lazy" decoding="async" className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full" />
        </div>
      </Container>
    </section>
  );
}
