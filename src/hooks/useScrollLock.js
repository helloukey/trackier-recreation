import { useEffect } from 'react';

/**
 * Lock page scroll while `active` (modal dialogs only — the reference's mobile menu does NOT lock scroll, FR-003).
 * Preserves scrollbar width to avoid layout shift. Restores on unmount.
 * @param {boolean} active
 */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    const { body, documentElement } = document;
    const prev = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.paddingRight;
    };
  }, [active]);
}
