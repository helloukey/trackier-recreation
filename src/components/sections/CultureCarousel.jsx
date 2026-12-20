import Carousel from '../ui/Carousel.jsx';

/* About "Growing Better Together" carousel (T070), measured: #F5FAFF card, 50px padding, title 26/500, copy 28/42 400
   heading-ink, dot navigation (active = 24px electric-blue pill). Autoplay 3000 / 500 ms; paused on hover/focus and
   under reduced motion (ui/Carousel). */
export default function CultureCarousel({ slides, label }) {
  return (
    <Carousel label={label} autoplayMs={3000} speedMs={500} perView={{ base: 1, md: 2, lg: 1 }} className="rounded-tag bg-about-tint px-5 py-[78px] md:px-[50px] md:py-[50px]">
      <Carousel.Viewport>
        {slides.map((s, i) => (
          <Carousel.Slide key={s.title} index={i} total={slides.length} className="md:pr-[50px] lg:pr-0">
            <h3 className="text-[22px] leading-7 font-medium text-heading-ink md:text-[26px] md:leading-8">{s.title}</h3>
            <p className="mt-6 text-[18px] leading-[30px] font-normal text-heading-ink md:text-[28px] md:leading-[42px]">{s.body}</p>
          </Carousel.Slide>
        ))}
      </Carousel.Viewport>
      <Carousel.Dots className="mt-6 flex justify-center" dotClassName={(on) => `flex h-6 items-center justify-center px-0.5 after:block after:h-2.5 after:rounded-round ${on ? 'after:w-6 after:bg-electric-blue' : 'after:w-2.5 after:bg-hero-navy'}`} />
    </Carousel>
  );
}
