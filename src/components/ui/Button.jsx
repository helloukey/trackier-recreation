import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { resolveLink } from '../../lib/links.js';
import ExternalHint from './ExternalHint.jsx';

/*
 * Buttons and CTA links. Every variant is a measured reference style
 * (reference/measurements/computed.json buttons; hover only where states.json recorded a change, FR-025).
 * Text: 18px/600 at ≥768px, 16px at ≤767px (DESIGN.md "Button"). Explicit variants, no boolean style props
 * (vercel-composition-patterns: patterns-explicit-variants).
 */
const BASE =
  'inline-flex items-center justify-center gap-2 font-sans leading-none whitespace-nowrap no-underline ' +
  'transition-[color,background-color,border-color] duration-(--duration-button) ';
const TEXT = 'text-button-sm md:text-button';

export const BUTTON_VARIANTS = {
  // Home hero "Book a Demo" (graphite; hover: text → signal green)
  graphite: `${TEXT} rounded-button border-2 border-graphite-button bg-graphite-button p-2.5 text-white hover:text-signal-green`,
  // Hero "Explore the Platform" on navy (no recorded hover change)
  outlineLight: `${TEXT} rounded-button border-2 border-white bg-transparent p-2.5 text-white`,
  // Request Demo "Explore the Platform" on light (no recorded hover change)
  outlineDark: `${TEXT} rounded-button border-2 border-midnight-navy bg-transparent p-2.5 text-midnight-navy`,
  // Performance "Request Demo" (navy fill)
  dark: `${TEXT} rounded-button border-2 border-midnight-navy bg-midnight-navy px-5 py-2.5 text-white`,
  // Performance "Free Trial" (electric blue fill)
  blue: `${TEXT} rounded-button border-2 border-electric-blue bg-electric-blue px-5 py-2.5 text-white`,
  // Affiliate Platform "Free Trial" (green fill, white text: recorded contrast conflict, design-research §6)
  greenFill: `${TEXT} rounded-button border-2 border-signal-green bg-signal-green px-5 py-2.5 text-white`,
  // Green conversion CTA with arrow (navy text; e.g. Home "Curious to See" Book a Demo)
  green: 'text-button rounded-hairline bg-signal-green py-2.5 pr-[15px] pl-3 text-midnight-navy',
  // Pricing "Still Comparing" Book a Demo (navy, hairline radius)
  navyCompact: 'text-button rounded-hairline bg-midnight-navy py-2.5 pr-[15px] pl-3 text-white',
  // Header "Request Demo" (hover: bg → signal green, text → navy; 0.4s)
  headerDemo:
    'text-button rounded-button bg-footer-ink p-3 text-white duration-(--duration-header-button) hover:bg-signal-green hover:text-midnight-navy',
  // Header "Free Trial" on navy pages (hover: text + border → signal green; 0.4s)
  headerTrialOnDark:
    'text-button rounded-button border-2 border-white bg-transparent p-2.5 text-white duration-(--duration-header-button) hover:border-signal-green hover:text-signal-green',
  // Header "Free Trial" on light pages (hover measured 2026-12-20, shell.json: text + border → signal green; 0.4s)
  headerTrialOnLight:
    'text-button rounded-button border-2 border-black bg-transparent p-2.5 text-black duration-(--duration-header-button) hover:border-signal-green hover:text-signal-green',
  // Affiliate Platform "Book A Demo" (pink, 600)
  pink: `${TEXT} rounded-button bg-brand-pink px-[15px] py-2.5 text-white`,
  // About "View Open Roles" (pink, 700; recorded contrast conflict)
  pinkStrong: `${TEXT} font-bold rounded-button bg-brand-pink px-[15px] py-2.5 text-white`,
  // Pricing "30 Days Free Trial" (green, 700, white text: recorded contrast conflict)
  trialGreen: 'text-button font-bold rounded-button bg-signal-green px-6 py-3 text-white',
  // Industry cards "Learn More" (stays 18px on mobile; no recorded hover change)
  learnMore: 'text-button min-h-9 rounded-hairline border border-black bg-transparent py-1.5 pr-[5px] pl-[9px] text-forest-green',
  // "Discover Trackier MCP" pill (500 weight; border-color 0.3s ease-out)
  pill:
    'text-button-sm font-medium md:text-button rounded-pill border border-white bg-transparent px-3.5 py-[13px] text-black transition-[border-color] ease-out md:py-3.5 md:pr-[15px]',
  // "SUCCESS STORIES" tag (20/600, pill-border)
  tag: 'text-nav font-semibold rounded-tag border border-pill-border bg-white px-6 py-3 text-hero-navy',
  // Request Demo form "SUBMIT" (black, 20/600, 54px tall)
  submit: 'w-full text-nav font-semibold rounded-button bg-black p-3 text-white min-h-[54px]',
};

const WITH_ARROW = new Set(['green', 'navyCompact', 'learnMore', 'pill']);

/**
 * @param {{ variant: keyof typeof BUTTON_VARIANTS, href?: string, newTab?: boolean, type?: 'button'|'submit',
 *           onClick?: Function, children: React.ReactNode, className?: string, disabled?: boolean, ref?: any }} props
 */
export default function Button({ variant, href, newTab, type = 'button', className = '', children, ref, ...rest }) {
  const classes = `${BASE}${BUTTON_VARIANTS[variant]} ${className}`.trim();
  const content = (
    <>
      {children}
      {WITH_ARROW.has(variant) ? <ArrowRight aria-hidden="true" size={20} strokeWidth={2} /> : null}
    </>
  );

  if (href === undefined) {
    return (
      <button ref={ref} type={type} className={classes} {...rest}>
        {content}
      </button>
    );
  }

  const link = resolveLink(href, { newTab });
  if (link.kind === 'internal') {
    return (
      <Link ref={ref} to={link.href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  const opensNewTab = link.kind === 'third-party' && link.newTab;
  return (
    <a
      ref={ref}
      href={link.href}
      className={classes}
      {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {content}
      {link.kind === 'anchor' ? null : <ExternalHint newTab={opensNewTab} />}
    </a>
  );
}
