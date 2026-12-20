// JSDoc content types (data-model.md). Data modules under src/data/ hold verbatim reference copy; components never hard-code copy.

/**
 * @typedef {Object} Image
 * @property {string | object} src   Imported module (string or vite-imagetools picture object) — never a remote URL (FR-045)
 * @property {string} alt            Reference alt text; company name for logos; '' for purely decorative images
 * @property {number} width
 * @property {number} height
 * @property {'high' | 'lazy'} [priority]  'high' only for each page's hero image
 */

/**
 * @typedef {Object} NavItem
 * @property {string} label    Exact reference label
 * @property {string} href     Reference href, resolved by lib/links.js
 * @property {boolean} [newTab] True only where the reference uses target="_blank" (third-party links)
 * @property {string} [group]  Mega-menu group: 'Essential Suite' | 'Built for You' | 'Best in Class'
 * @property {Image} [icon]
 */

/**
 * @typedef {string | { text: string, href: string, newTab?: boolean }} RichTextPart
 * @typedef {RichTextPart[]} RichText
 */

/**
 * @typedef {Object} Testimonial
 * @property {string} id
 * @property {string} quote
 * @property {string} [quoteShort]
 * @property {string} name
 * @property {string} role
 * @property {string} company
 * @property {Image} [photo]
 */

/** @typedef {{ id: string, name: string, image: Image }} CustomerLogo */
/** @typedef {{ id: string, question: string, answer: RichText }} FaqItem */
/** @typedef {{ label: string, href?: string, action?: 'open-video', variant: string }} CTA */

/**
 * @typedef {Object} Page
 * @property {string} route
 * @property {string} title
 * @property {string} description
 * @property {'onDark' | 'onLight'} headerTheme
 */

export {};
