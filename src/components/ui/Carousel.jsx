import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useInView } from '../../hooks/useInView.js';

/*
 * One carousel engine for every reference carousel (FR-023, research R6), on embla-carousel.
 * Measured settings live with each caller (design-research §1):
 *   logo strip 3000/500ms · 5 per view (2 mobile) | homepage testimonials vertical · 3 visible · 5000/300ms
 *   culture carousel & image carousels 3000/500ms | affiliate slides 5000/500ms
 * Autoplay pauses on hover, on focus within, and when off-screen; it is disabled under reduced motion.
 * WAI-ARIA carousel pattern: region + roledescription, slides labelled "n of N", live region polite when not autoplaying.
 */
const CarouselContext = createContext(null);
function useCarousel(part) {
  const ctx = use(CarouselContext);
  if (!ctx) throw new Error(`<Carousel.${part}> must be used inside <Carousel>`);
  return ctx;
}

// Static class strings so Tailwind can generate them.
const PER_VIEW = {
  base: { 1: '[--per-view:1]', 2: '[--per-view:2]', 3: '[--per-view:3]', 4: '[--per-view:4]', 5: '[--per-view:5]' },
  md: { 1: 'md:[--per-view:1]', 2: 'md:[--per-view:2]', 3: 'md:[--per-view:3]', 4: 'md:[--per-view:4]', 5: 'md:[--per-view:5]' },
  lg: { 1: 'lg:[--per-view:1]', 2: 'lg:[--per-view:2]', 3: 'lg:[--per-view:3]', 4: 'lg:[--per-view:4]', 5: 'lg:[--per-view:5]', 6: 'lg:[--per-view:6]' },
};

// embla `duration` is a unitless speed (recommended 20–60); ~20ms of travel per unit approximates the reference ms.
const toEmblaDuration = (ms) => Math.min(60, Math.max(10, Math.round(ms / 20)));

/**
 * @param {{ label: string, axis?: 'x'|'y', loop?: boolean, autoplayMs?: number, speedMs?: number,
 *           perView?: { base: number, md?: number, lg?: number }, className?: string, children: React.ReactNode }} props
 */
export default function Carousel({ label, axis = 'x', loop = true, autoplayMs, speedMs = 500, perView = { base: 1 }, className = '', children }) {
  const reducedMotion = useReducedMotion();
  const plugins = useMemo(
    () => (autoplayMs && !reducedMotion ? [Autoplay({ delay: autoplayMs, stopOnInteraction: false, stopOnMouseEnter: true })] : []),
    [autoplayMs, reducedMotion],
  );
  const [viewportRef, api] = useEmblaCarousel({ axis, loop, align: 'start', duration: toEmblaDuration(speedMs) }, plugins);
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState([]);
  const rootRef = useRef(null);
  const inView = useInView(rootRef, { rootMargin: '0px' });
  const focusWithin = useRef(false);

  useEffect(() => {
    if (!api) return undefined;
    const sync = () => {
      setSnaps(api.scrollSnapList());
      setSelected(api.selectedScrollSnap());
    };
    sync();
    api.on('select', sync).on('reInit', sync);
    return () => {
      api.off('select', sync).off('reInit', sync);
    };
  }, [api]);

  // Pause when off-screen; resume when visible again (unless focus is inside).
  useEffect(() => {
    const autoplay = api?.plugins()?.autoplay;
    if (!autoplay) return;
    if (inView && !focusWithin.current) autoplay.play();
    else autoplay.stop();
  }, [api, inView]);

  const onFocus = () => {
    focusWithin.current = true;
    api?.plugins()?.autoplay?.stop();
  };
  const onBlur = (event) => {
    if (rootRef.current?.contains(event.relatedTarget)) return;
    focusWithin.current = false;
    if (inView) api?.plugins()?.autoplay?.play();
  };

  const scrollTo = useCallback((i) => api?.scrollTo(i), [api]);
  const perViewClasses = [PER_VIEW.base[perView.base], perView.md ? PER_VIEW.md[perView.md] : '', perView.lg ? PER_VIEW.lg[perView.lg] : '']
    .filter(Boolean)
    .join(' ');
  const autoplaying = plugins.length > 0;

  return (
    <CarouselContext value={{ api, viewportRef, axis, selected, snaps, scrollTo, autoplaying }}>
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`${perViewClasses} ${className}`}
      >
        {children}
      </div>
    </CarouselContext>
  );
}

/** Scrolling window. Vertical carousels need an explicit height via className (e.g. measured slide height × 3). */
function Viewport({ className = '', children }) {
  const { viewportRef, axis, autoplaying } = useCarousel('Viewport');
  return (
    <div ref={viewportRef} className={`overflow-hidden ${className}`}>
      <div aria-live={autoplaying ? 'off' : 'polite'} className={`flex ${axis === 'y' ? 'h-full flex-col' : ''}`}>
        {children}
      </div>
    </div>
  );
}

/** @param {{ index: number, total: number, className?: string, children: React.ReactNode }} props */
function Slide({ index, total, className = '', children }) {
  return (
    <div role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${total}`} className={`min-w-0 min-h-0 shrink-0 grow-0 basis-[calc(100%/var(--per-view))] ${className}`}>
      {children}
    </div>
  );
}

/** Dot navigation (named buttons). `className(active)` styles each dot to the reference. */
function Dots({ className = '', dotClassName = () => '' }) {
  const { snaps, selected, scrollTo } = useCarousel('Dots');
  if (snaps.length < 2) return null;
  return (
    <div className={className}>
      {snaps.map((_, i) => (
        <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={i === selected} onClick={() => scrollTo(i)} className={dotClassName(i === selected)} />
      ))}
    </div>
  );
}

/** @param {{ direction: 'prev'|'next', label?: string, className?: string, children: React.ReactNode }} props */
function Arrow({ direction, label, className = '', children }) {
  const { api } = useCarousel('Arrow');
  return (
    <button
      type="button"
      aria-label={label ?? (direction === 'prev' ? 'Previous slide' : 'Next slide')}
      onClick={() => (direction === 'prev' ? api?.scrollPrev() : api?.scrollNext())}
      className={className}
    >
      {children}
    </button>
  );
}

Carousel.Viewport = Viewport;
Carousel.Slide = Slide;
Carousel.Dots = Dots;
Carousel.Arrow = Arrow;
