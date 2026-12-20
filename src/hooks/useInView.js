import { useEffect, useState } from 'react';

// One shared IntersectionObserver per option set (vercel-react-best-practices: client-event-listeners —
// deduplicate global listeners). Callbacks are keyed by element.
const observers = new Map();

function getObserver(rootMargin, threshold) {
  const key = `${rootMargin}|${threshold}`;
  if (!observers.has(key)) {
    const callbacks = new Map();
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => callbacks.get(entry.target)?.(entry)),
      { rootMargin, threshold },
    );
    observers.set(key, { io, callbacks });
  }
  return observers.get(key);
}

/**
 * Observe an element. `once` stops observing after the first intersection (entrance animations, counters).
 * @param {React.RefObject<Element>} ref
 * @param {{ once?: boolean, rootMargin?: string, threshold?: number }} [options]
 * @returns {boolean} whether the element is (or has been, with `once`) in view
 */
export function useInView(ref, { once = false, rootMargin = '0px 0px -10% 0px', threshold = 0 } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const { io, callbacks } = getObserver(rootMargin, threshold);
    callbacks.set(el, (entry) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) {
          io.unobserve(el);
          callbacks.delete(el);
        }
      } else if (!once) {
        setInView(false);
      }
    });
    io.observe(el);
    return () => {
      io.unobserve(el);
      callbacks.delete(el);
    };
  }, [ref, once, rootMargin, threshold]);
  return inView;
}
