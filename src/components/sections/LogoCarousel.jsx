import Carousel from '../ui/Carousel.jsx';
import Picture from '../ui/Picture.jsx';

/*
 * Customer logo strip (T027, FR-023), measured on the reference home (shared-sections.json):
 * 1300px wide, slides 244×160 with ~20px gaps (5 per view), each logo scaled down inside a 244×150 box;
 * 2 per view at ≤767px. Autoplay 3000ms, 500ms transition, looping; pauses on hover/focus/off-screen and is
 * disabled under reduced motion (ui/Carousel).
 */
export default function LogoCarousel({ logos, label = 'Customer logos', className = '' }) {
  return (
    <Carousel label={label} autoplayMs={3000} speedMs={500} perView={{ base: 2, md: 4, lg: 5 }} className={className}>
      <Carousel.Viewport>
        {logos.map((logo, i) => (
          <Carousel.Slide key={logo.id} index={i} total={logos.length} className="px-2.5">
            <div className="flex h-40 items-center justify-center">
              <Picture image={logo.image} className="max-h-[150px] w-auto max-w-full object-scale-down" />
            </div>
          </Carousel.Slide>
        ))}
      </Carousel.Viewport>
    </Carousel>
  );
}
