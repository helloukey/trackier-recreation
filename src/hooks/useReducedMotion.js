import { useMediaQuery } from './useMediaQuery.js';

/** True when the user prefers reduced motion (spec edge case "Reduced motion"). */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
