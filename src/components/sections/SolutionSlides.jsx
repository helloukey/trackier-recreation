import Carousel from '../ui/Carousel.jsx';
import Container from '../ui/Container.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';
import Picture from '../ui/Picture.jsx';

/*
 * Performance "solutions" (T049). The task text planned four alternating MediaRows, but the reference renders them
 * as ONE slider (computed.json: h3 slides 1300px apart in a 665px electric-blue band; chevron prev/next; 4 dots),
 * so this follows the reference. Slide: illustration, 23/27.6 500 white centred title, white copy.
 * Autoplay 3000 / 500 ms like the page's other sliders; paused on hover/focus and under reduced motion (ui/Carousel).
 */
export default function SolutionSlides({ id, content }) {
  const { label, slides, chevronLeft, chevronRight } = content;
  return (
    <section data-section={id} aria-label={label} className="flex items-center bg-electric-blue py-6 text-white md:min-h-[665px] lg:py-[60px]">
      <Container>
        <Carousel label={label} autoplayMs={3000} speedMs={500} perView={{ base: 1 }} className="relative">
          <Carousel.Viewport>
            {slides.map((s, i) => (
              <Carousel.Slide key={s.title} index={i} total={slides.length} className="px-10 text-center lg:px-[120px]">
                <Picture image={s.image} className="mx-auto h-auto w-[160px] lg:w-[250px]" />
                <h3 className="mt-4 lg:mt-8 text-[23px] leading-[27.6px] font-medium">{s.title}</h3>
                <p className="mx-auto mt-4 max-w-[960px] text-body-sm whitespace-pre-line md:text-body">{s.body}</p>
              </Carousel.Slide>
            ))}
          </Carousel.Viewport>
          <Carousel.Arrow direction="prev" className="absolute top-1/2 left-0 -translate-y-1/2 p-2 text-white">
            <InlineSvg svg={chevronLeft} className="icon-current size-6" />
          </Carousel.Arrow>
          <Carousel.Arrow direction="next" className="absolute top-1/2 right-0 -translate-y-1/2 p-2 text-white">
            <InlineSvg svg={chevronRight} className="icon-current size-6" />
          </Carousel.Arrow>
          <Carousel.Dots className="mt-4 flex justify-center gap-1 lg:mt-10" dotClassName={(on) => `flex size-6 items-center justify-center after:size-2 after:rounded-round ${on ? 'after:bg-white' : 'after:bg-white/40'}`} />
        </Carousel>
      </Container>
    </section>
  );
}
