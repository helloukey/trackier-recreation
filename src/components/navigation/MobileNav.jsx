import { Suspense, lazy, useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import InlineSvg from '../ui/InlineSvg.jsx';
import NavLink from './NavLink.jsx';
import { TOP_NAV } from '../../data/navigation.js';
import { MOBILE_NAV_QUERY, useMediaQuery } from '../../hooks/useMediaQuery.js';
import menuBar from '../../assets/icons/menu-bar.svg?raw';
import menuClose from '../../assets/icons/menu-close.svg?raw';
import caretDown from '../../assets/icons/caret-down.svg?raw';

const MenuPanel = lazy(() => import('./MenuPanel.jsx'));

/*
 * Mobile navigation (≤1024px, FR-003), measured from the reference (shell.json, states/shell-mobile-*.png):
 * toggle 44×24 hit area with the 24px icon at its left edge (x321 @375, x714 @768) (menu bar → ✕); a compact midnight-navy dropdown 2px below the 64px header,
 * full width minus 10px margins (≤767px) or 509px right-aligned (768–1024px); rows 18/27 500 white, padding 8px 16px;
 * a group expands in place into a white card (10px radius; desktop panels are 22px) inset 10px inside the dark list, 20px padding
 * (pink title + flipped caret). Header CTAs are not shown and page
 * scrolling is NOT locked — both as on the reference. Escape closes and returns focus to the toggle.
 */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState(null);
  const listId = useId();
  const toggleRef = useRef(null);
  const { pathname } = useLocation();
  const isMobileNav = useMediaQuery(MOBILE_NAV_QUERY);

  const close = () => {
    setOpen(false);
    setGroup(null);
  };
  // Close on navigation and when resized past the breakpoint (spec edge case "Menus at the breakpoint"):
  // reset during render when the key changes, instead of an effect (react-hooks/set-state-in-effect).
  const resetKey = `${pathname}|${isMobileNav}`;
  const [prevKey, setPrevKey] = useState(resetKey);
  if (prevKey !== resetKey) {
    setPrevKey(resetKey);
    setOpen(false);
    setGroup(null);
  }
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setGroup(null);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="ml-auto lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => (open ? close() : setOpen(true))}
        className="flex h-6 w-11 items-center justify-start text-(--toggle-icon)"
      >
        <InlineSvg svg={open ? menuClose : menuBar} className="icon-current size-6" />
      </button>

      <nav
        id={listId}
        aria-label="Main"
        hidden={!open}
        className="absolute top-[calc(100%+2px)] right-2.5 left-2.5 z-40 md:left-auto md:w-[509px]"
      >
        <ul className="bg-midnight-navy">
          {TOP_NAV.map((entry) => {
            if (entry.href) {
              return (
                <li key={entry.label}>
                  <NavLink href={entry.href} onClick={close} className="block px-4 py-2 text-body leading-[27px] font-medium text-white hover:text-brand-pink">
                    {entry.label}
                  </NavLink>
                </li>
              );
            }
            const expanded = group === entry.menu;
            const panelId = `${listId}-${entry.menu}`;
            return (
              <li key={entry.label}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setGroup(expanded ? null : entry.menu)}
                  className={`flex w-full items-center gap-[5px] px-4 py-2 text-left text-body leading-[27px] font-medium hover:text-brand-pink ${expanded ? 'text-brand-pink' : 'text-white'}`}
                >
                  {entry.label}
                  <InlineSvg svg={caretDown} className={`caret h-4 w-2.5 ${expanded ? 'rotate-180' : ''}`} />
                </button>
                {expanded ? (
                  <div id={panelId} className="p-2.5">
                    <Suspense fallback={null}>
                      <MenuPanel menu={entry.menu} layout="mobile" onNavigate={close} />
                    </Suspense>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
