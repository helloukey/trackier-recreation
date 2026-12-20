import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion.js';

/**
 * Counter (T068; FR-024): counts from 0 to `target` with requestAnimationFrame once the element enters view, runs
 * once, and shows the final value immediately under reduced motion (or without IntersectionObserver).
 */
export function easeOut(t) {
  return 1 - (1 - t) ** 3;
}

export function useCountUp(target, { durationMs = 2000 } = {}) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (reduced || !el || typeof IntersectionObserver === 'undefined') return undefined;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started.current) return;
      started.current = true;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / durationMs);
        setValue(Math.round(target * easeOut(t)));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced, target, durationMs]);

  const noObserver = typeof IntersectionObserver === 'undefined';
  return [ref, reduced || noObserver ? target : value];
}
