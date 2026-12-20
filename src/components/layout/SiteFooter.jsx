import InlineSvg from '../ui/InlineSvg.jsx';
import NavLink from '../navigation/NavLink.jsx';
import { BADGES, COPYRIGHT, FOOTER_COLUMNS, FOOTER_LOGO, LEGAL_LINKS, RECREATION_NOTICE, SOCIAL_LINKS } from '../../data/footer.js';

/*
 * Site footer (FR-004, FR-043), measured from the reference (reference/measurements/shell.json):
 * ≥1025px: logo 200×25 (y22) left + five 27px lilac social squares right; 1px #D4D4D4 rule at y80; five 262px
 *   columns (headings y101, 20/20 700 footer-ink; links from y141, 16/24 500 footer-gray, 29px pitch); rule at y432;
 *   legal row (15/22.5) with badges 30px tall at y453; total 513px.
 * ≤1024px: column text is CENTRED (reference screenshots home@768/375). 768–1024px: columns 3 + 2 in equal slots
 *   (33% then 50%), badges row above the copyright + legal row.
 * ≤767px: centred logo + socials, stacked centred columns (50px apart), badges in 90×50 boxes (3 + 2), copyright 12px, legal 14px.
 * No hover changes on links or social icons (measured).
 * The recreation notice (FR-043) is the one permitted addition: its own small line under the legal row, so the
 * reference legal row itself stays identical (accepted deviation, design-review.md).
 */
const COLUMN_SLOTS = ['md:basis-1/3', 'md:basis-1/3', 'md:basis-1/3', 'md:basis-1/2', 'md:basis-1/2'];

export default function SiteFooter() {
  return (
    // Reference box model (shell.json; footer@1280): a 10px outer gutter around a ≤1320px box whose rules run edge to
    // edge (x60–1380 at 1440, x10–1270 at 1280), with content inset another 10px inside it.
    <footer className="mx-auto w-full max-w-[calc(var(--container-site)+20px)] p-2.5 text-footer-gray">
      {/* Top row: logo + social (rule at y80: 10px pad + 12 + 27 + 31) */}
      <div className="flex flex-col items-center gap-5 pt-3 pb-[31px] md:flex-row md:justify-between">
        <NavLink href="/" aria-label="Trackier home" className="flex md:pl-2.5">
          <img src={FOOTER_LOGO.src} alt={FOOTER_LOGO.alt} width={FOOTER_LOGO.width} height={FOOTER_LOGO.height} loading="lazy" decoding="async" className="h-[25px] w-[200px]" />
        </NavLink>
        <ul className="flex gap-3 md:pr-2.5">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.label}>
              {/* Visible-text-free link: the name is sr-only text, not aria-label, so NavLink's "(opens in a new tab)" hint stays in it. */}
              <NavLink href={s.href} newTab={s.newTab} className="flex size-[27px] items-center justify-center rounded-[2px] bg-social-lilac text-white">
                <InlineSvg svg={s.icon} className="icon-current size-[17px]" />
                <span className="sr-only">{s.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Link columns. ≥1025px: 10px row inset, then five equal columns with 10px left / 20px right padding: 262px
          pitch and 232px of content at 1440 (shell.json footer.links w=232), 250/220px at 1280, so long labels wrap
          as on the reference; 40px from the last link to the legal rule (links end y392, rule y432). */}
      <div className="flex flex-col gap-[50px] border-t border-divider pt-5 pb-16 md:flex-row md:flex-wrap md:gap-x-0 md:gap-y-[60px] md:pt-5 lg:flex-nowrap lg:pb-10 lg:pl-2.5">
        {FOOTER_COLUMNS.map((col, i) => (
          <nav key={col.heading} aria-label={col.heading} className={`px-5 text-center md:px-0 lg:basis-1/5 lg:pr-5 lg:pl-2.5 lg:text-left ${COLUMN_SLOTS[i]}`}>
            <div>
              <h2 className="text-nav leading-5 font-bold text-footer-ink">{col.heading}</h2>
              <ul className="mt-5 space-y-[5px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <NavLink href={link.href} newTab={link.newTab} className="block text-body-lg-sm text-footer-gray">
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        ))}
      </div>

      {/* Legal row: copyright + legal links (left), compliance badges (right). Sizes are one-off measured values. */}
      <div className="flex flex-col-reverse items-center gap-5 border-t border-divider pt-9 pb-5 md:pt-10 lg:flex-row lg:justify-between lg:pt-5 lg:pr-10 lg:pl-5">
        <div className="flex flex-col items-center gap-1 text-[12px] leading-[18px] font-normal md:text-[15px] md:leading-[22.5px] lg:flex-row lg:gap-[17px]">
          <p>{COPYRIGHT}</p>
          <ul className="flex flex-wrap justify-center text-[14px] leading-[21px] md:text-[15px] md:leading-[22.5px]">
            {LEGAL_LINKS.map((l) => (
              <li key={l.label} className="border-l border-divider px-2 first:border-l-0 first:pl-0">
                <NavLink href={l.href} className="text-footer-gray">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <ul className="flex w-full flex-wrap justify-evenly gap-y-5 md:w-auto md:justify-center md:gap-5">
          {BADGES.map((b) => (
            <li key={b.alt}>
              <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" className="h-[50px] w-[90px] object-contain md:h-[30px] md:w-auto" />
            </li>
          ))}
        </ul>
      </div>
      <p data-recreation-notice className="pb-2 text-center text-pretty text-[12px] leading-[18px] font-normal text-footer-gray lg:pl-5 lg:text-left">{RECREATION_NOTICE}</p>
    </footer>
  );
}
