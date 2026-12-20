import { createContext, use, useId, useRef, useState } from 'react';

/*
 * Compound WAI-ARIA tabs (FR-021): <Tabs><Tabs.List><Tabs.Tab/></Tabs.List><Tabs.Panel/></Tabs>.
 * Automatic activation, roving tabindex, Arrow/Home/End keys. Styling stays with the caller (the reference's
 * Home and Performance tab designs differ). vercel-composition-patterns: architecture-compound-components;
 * ui-ux-pro-max react "Compound components".
 */
const TabsContext = createContext(null);

function useTabs(part) {
  const ctx = use(TabsContext);
  if (!ctx) throw new Error(`<Tabs.${part}> must be used inside <Tabs>`);
  return ctx;
}

/**
 * @param {{ defaultValue: string, value?: string, onValueChange?: (v: string) => void, className?: string, children: React.ReactNode }} props
 */
export default function Tabs({ defaultValue, value, onValueChange, className = '', children }) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const selected = value ?? uncontrolled;
  const select = (v) => {
    if (value === undefined) setUncontrolled(v);
    onValueChange?.(v);
  };
  const baseId = useId();
  const listRef = useRef(null);
  return (
    <TabsContext value={{ selected, select, baseId, listRef }}>
      <div className={className}>{children}</div>
    </TabsContext>
  );
}

/**
 * `orientation`: 'horizontal' (Left/Right) | 'vertical' (Up/Down; Performance's stacked tab list), per WAI-ARIA tabs.
 * @param {{ label: string, orientation?: 'horizontal'|'vertical', className?: string, children: React.ReactNode }} props
 */
function TabsList({ label, orientation = 'horizontal', className = '', children }) {
  const { listRef } = useTabs('List');
  const onKeyDown = (event) => {
    const tabs = [...listRef.current.querySelectorAll('[role="tab"]:not([disabled])')];
    const current = tabs.indexOf(document.activeElement);
    if (current === -1) return;
    const [nextKey, prevKey] = orientation === 'vertical' ? ['ArrowDown', 'ArrowUp'] : ['ArrowRight', 'ArrowLeft'];
    const next = {
      [nextKey]: (current + 1) % tabs.length,
      [prevKey]: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  };
  return (
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus -- focus lives on the child tabs (roving tabindex)
    <div ref={listRef} role="tablist" aria-label={label} aria-orientation={orientation} onKeyDown={onKeyDown} className={className}>
      {children}
    </div>
  );
}

/** @param {{ value: string, className?: string | ((selected: boolean) => string), children: React.ReactNode }} props */
function Tab({ value, className = '', children }) {
  const { selected, select, baseId } = useTabs('Tab');
  const isSelected = selected === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={isSelected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      onClick={() => select(value)}
      className={typeof className === 'function' ? className(isSelected) : className}
    >
      {children}
    </button>
  );
}

/** @param {{ value: string, className?: string, children: React.ReactNode }} props */
function TabPanel({ value, className = '', children }) {
  const { selected, baseId } = useTabs('Panel');
  const isSelected = selected === value;
  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      hidden={!isSelected}
      tabIndex={0}
      className={className}
    >
      {isSelected ? children : null}
    </div>
  );
}

Tabs.List = TabsList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;
