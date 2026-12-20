import { createContext, use, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import InlineSvg from '../ui/InlineSvg.jsx';
import caretDown from '../../assets/icons/caret-down.svg?raw';

/*
 * Desktop navigation menus (FR-001, FR-002), compound: <NavMenu.Root><NavMenu.Item><NavMenu.Trigger/><NavMenu.Panel/></NavMenu.Item></NavMenu.Root>.
 * Reference behaviour (shell.json, states.json): opens on HOVER with a 500ms fade; the title turns brand pink on
 * hover/open and its caret flips. Accessibility additions (invisible): real <button> triggers with aria-expanded,
 * click/Enter/Space/ArrowDown open, Escape closes and returns focus, click-outside and focus-out close.
 */
const NavMenuContext = createContext(null);
const ItemContext = createContext(null);

export function NavMenuRoot({ className = '', children }) {
  const [openId, setOpenId] = useState(null);
  const rootRef = useRef(null);
  const { pathname } = useLocation();
  const close = useCallback(() => setOpenId(null), []);

  // Close on navigation: reset during render when the route changes (React: "adjusting state when a prop changes").
  const [routeKey, setRouteKey] = useState(pathname);
  if (routeKey !== pathname) {
    setRouteKey(pathname);
    setOpenId(null);
  }

  // Close on outside pointer and Escape (focus returns to the open trigger).
  useEffect(() => {
    if (!openId) return undefined;
    const onPointer = (e) => {
      if (!rootRef.current?.contains(e.target)) close();
    };
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      rootRef.current?.querySelector(`[data-menu-trigger="${openId}"]`)?.focus();
      close();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [openId, close]);

  return (
    <NavMenuContext value={{ openId, setOpenId, close }}>
      <div ref={rootRef} className={className}>
        {children}
      </div>
    </NavMenuContext>
  );
}

function useNavMenu(part) {
  const ctx = use(NavMenuContext);
  if (!ctx) throw new Error(`<NavMenu.${part}> must be used inside <NavMenu.Root>`);
  return ctx;
}

/** `positioning`: 'anchored' (dropdown under its trigger) | 'container' (mega panel spans the header container). */
export function NavMenuItem({ id, positioning = 'anchored', children }) {
  const { openId, setOpenId } = useNavMenu('Item');
  const panelId = useId();
  const open = openId === id;
  // How the open menu was opened: a click on a menu that hover already opened keeps it open (the pointer moved
  // onto the trigger first, so a toggle would close it under the user's cursor); a second click closes it.
  const openedByRef = useRef(null);
  // Hover-open only for a real mouse: on touch, a tap fires pointerenter then click, which would open and
  // immediately re-close the menu (touch laptops / iPad landscape at ≥1025px). Touch and pen use the click toggle.
  const onBlur = (e) => {
    if (open && !e.currentTarget.contains(e.relatedTarget)) setOpenId(null);
  };
  return (
    <ItemContext value={{ id, open, panelId, positioning, openedByRef }}>
      <div
        className={positioning === 'anchored' ? 'relative' : ''}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse' || open) return;
          openedByRef.current = 'hover';
          setOpenId(id);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setOpenId((cur) => (cur === id ? null : cur));
        }}
        onBlur={onBlur}
      >
        {children}
      </div>
    </ItemContext>
  );
}

function useItem(part) {
  const ctx = use(ItemContext);
  if (!ctx) throw new Error(`<NavMenu.${part}> must be used inside <NavMenu.Item>`);
  return ctx;
}

export function NavMenuTrigger({ children }) {
  const { setOpenId } = useNavMenu('Trigger');
  const { id, open, panelId, openedByRef } = useItem('Trigger');
  const onClick = () => {
    if (open && openedByRef.current === 'hover') {
      openedByRef.current = 'click';
      return;
    }
    openedByRef.current = open ? null : 'click';
    setOpenId(open ? null : id);
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      openedByRef.current = 'click';
      setOpenId(id);
      // The panel content is a lazy chunk: retry for up to ~1s of frames until its first link exists.
      const focusFirst = (tries) => {
        const link = document.getElementById(panelId)?.querySelector('a');
        if (link) link.focus();
        else if (tries > 0) requestAnimationFrame(() => focusFirst(tries - 1));
      };
      requestAnimationFrame(() => focusFirst(60));
    }
  };
  return (
    <button
      type="button"
      data-menu-trigger={id}
      aria-expanded={open}
      aria-controls={panelId}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={`nav-title flex items-center gap-[5px] px-4 py-2 text-nav leading-[27px] font-medium transition-colors duration-(--duration-button) hover:text-brand-pink ${open ? 'text-brand-pink' : 'text-(--nav-text)'}`}
    >
      {children}
      <InlineSvg svg={caretDown} className={`caret h-[18px] w-[11px] transition-transform duration-(--duration-button) ${open ? 'rotate-180' : ''}`} />
    </button>
  );
}

/** Panel: rendered only while open (fade-in 500ms, as the reference). */
export function NavMenuPanel({ className = '', children }) {
  const { open, panelId, positioning } = useItem('Panel');
  const ref = useRef(null);
  const [top, setTop] = useState(undefined);

  // The mega panel spans the header container but starts at its trigger's bottom edge (reference: y=63 at 1440);
  // the card sits 10px lower (pt-2.5, reference card y=73).
  useLayoutEffect(() => {
    if (!open || positioning !== 'container' || !ref.current) return;
    const trigger = document.querySelector(`[aria-controls="${panelId}"]`);
    const container = ref.current.offsetParent;
    if (trigger && container) setTop(trigger.getBoundingClientRect().bottom - container.getBoundingClientRect().top);
  }, [open, positioning, panelId]);

  return open ? (
    <div
      ref={ref}
      id={panelId}
      style={positioning === 'container' ? { top } : undefined}
      className={`absolute z-40 animate-[fade-in_var(--duration-menu-open)_ease_both] ${positioning === 'container' ? 'inset-x-0 px-2.5 pt-2.5' : 'top-full -left-3 w-[365px] px-2.5 pt-2.5'} ${className}`}
    >
      {children}
    </div>
  ) : null;
}

export const NavMenu = { Root: NavMenuRoot, Item: NavMenuItem, Trigger: NavMenuTrigger, Panel: NavMenuPanel };
