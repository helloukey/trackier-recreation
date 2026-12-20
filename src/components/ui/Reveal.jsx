import { useLayoutEffect, useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/*
 * Scroll-triggered entrance animation, matching the reference's Elementor entrances (FR-026):
 * fadeInUp or zoomIn, 1.25s, played once, with 0/150/300/450ms stagger delays.
 * Content is never hidden without JS: the pending state is set only after hydration, and only below the fold.
 * Under reduced motion nothing animates and content is shown immediately.
 */
const EFFECTS = {
  fadeInUp: 'animate-fade-in-up',
  zoomIn: 'animate-zoom-in',
};
const DELAYS = { 0: '0ms', 150: '150ms', 300: '300ms', 450: '450ms' };

/**
 * @param {{ effect: keyof typeof EFFECTS, delay?: 0|150|300|450, as?: string, className?: string, children: React.ReactNode }} props
 */
export default function Reveal({ effect, delay = 0, as: Tag = 'div', className = '', children }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(ref, { once: true });
  const [state, setState] = useState('static'); // static → pending → played

  useLayoutEffect(() => {
    if (reducedMotion || !ref.current) return;
    // Elements already visible on first paint are not hidden (no flash, no LCP delay).
    const rect = ref.current.getBoundingClientRect();
    if (rect.top > window.innerHeight) setState('pending');
  }, [reducedMotion]);

  const playing = state === 'pending' && inView;
  return (
    <Tag
      ref={ref}
      data-reveal={playing ? 'played' : state === 'pending' ? 'pending' : undefined}
      className={`${playing ? EFFECTS[effect] : ''} ${className}`.trim()}
      style={playing ? { animationDelay: DELAYS[delay] } : undefined}
    >
      {children}
    </Tag>
  );
}
