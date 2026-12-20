import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion.js';

/**
 * Hero rotating word (design-research §1): next word every 3000 ms; the 500 ms fade-and-slide is CSS.
 * Under reduced motion the first word stays (and screenshots capture "Brands", contracts/visual-verification.md).
 */
export function useRotatingWord(count, intervalMs = 3000) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduced || count < 2) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), intervalMs);
    return () => clearInterval(id);
  }, [reduced, count, intervalMs]);
  return reduced ? 0 : index;
}
