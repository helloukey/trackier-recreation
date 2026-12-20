import { useSyncExternalStore } from 'react';

/**
 * Subscribe to a CSS media query. Server/first render returns `false`.
 * Reference breakpoints: '(max-width: 767px)' mobile, '(max-width: 1024px)' mobile navigation.
 * @param {string} query
 */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const MOBILE_QUERY = '(max-width: 767px)';
export const MOBILE_NAV_QUERY = '(max-width: 1024px)';
