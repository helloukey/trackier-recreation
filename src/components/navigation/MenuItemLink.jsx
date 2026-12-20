import NavLink from './NavLink.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';
import menuArrow from '../../assets/icons/menu-arrow.svg?raw';

/*
 * Menu rows, measured from the reference (reference/measurements/shell.json):
 * - Standard row: 50×50 tile (electric-blue 10% tint, 10px radius) with a 20px icon; label 18/27 500 with 5px inset.
 *   Hover: label → electric blue; `icon-ink` paths black → #356AFF, `icon-reveal` paths transparent → #356AFF.
 * - "Best in Class" row: 70×70 white tile (15px radius, 40px icon), two-line 20/25 600 label in menu-arrow ink,
 *   17px arrow at the row's right edge.
 */
export function MenuItemLink({ item, labelTone = 'ink', onNavigate }) {
  return (
    <NavLink
      href={item.href}
      newTab={item.newTab}
      onClick={onNavigate}
      className="group/item flex min-h-[50px] items-center rounded-tag focus-visible:outline-offset-4"
    >
      <span className="flex size-[50px] shrink-0 items-center justify-center rounded-tag bg-(--menu-tile-bg)">
        <InlineSvg svg={item.icon} className="menu-icon size-5" />
      </span>
      <span
        className={`pl-[5px] text-body leading-[27px] font-medium transition-colors duration-(--duration-button) group-hover/item:text-electric-blue group-focus-visible/item:text-electric-blue ${
          labelTone === 'ink' ? 'text-black' : 'text-menu-heading'
        }`}
      >
        {item.label}
      </span>
    </NavLink>
  );
}

export function BestInClassLink({ item, onNavigate }) {
  return (
    <NavLink href={item.href} newTab={item.newTab} onClick={onNavigate} className="group/item flex items-center gap-5">
      <span className="flex size-[70px] shrink-0 items-center justify-center rounded-tile-lg bg-white">
        <InlineSvg svg={item.icon} className="size-10" />
      </span>
      <span className="flex-1 text-nav leading-[25px] font-semibold text-menu-arrow transition-colors duration-(--duration-button) group-hover/item:text-electric-blue">
        {item.lines[0]}
        <br />
        {item.lines[1]}
      </span>
      <InlineSvg svg={menuArrow} className="menu-arrow size-[17px] text-menu-arrow" />
    </NavLink>
  );
}
