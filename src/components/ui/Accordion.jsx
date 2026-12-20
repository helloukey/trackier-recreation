import { createContext, use, useId, useState } from 'react';

/*
 * Compound accordion (FR-022): <Accordion><Accordion.Item value><Accordion.Trigger/><Accordion.Panel/></Accordion.Item></Accordion>.
 * Triggers are real <button>s inside a heading (level set by the caller to match the reference outline), with
 * aria-expanded/aria-controls. Panels animate height via `grid-template-rows: 0fr → 1fr` (research R7) and are
 * removed from the accessibility tree when collapsed. `mode`: 'single' (one open at a time) | 'multiple'.
 */
const AccordionContext = createContext(null);
const ItemContext = createContext(null);

function useAccordion(part) {
  const ctx = use(AccordionContext);
  if (!ctx) throw new Error(`<Accordion.${part}> must be used inside <Accordion>`);
  return ctx;
}
function useItem(part) {
  const ctx = use(ItemContext);
  if (!ctx) throw new Error(`<Accordion.${part}> must be used inside <Accordion.Item>`);
  return ctx;
}

/**
 * @param {{ mode?: 'single'|'multiple', defaultOpen?: string[], className?: string, children: React.ReactNode }} props
 */
export default function Accordion({ mode = 'single', defaultOpen = [], className = '', children }) {
  const [open, setOpen] = useState(() => new Set(defaultOpen));
  const toggle = (value) =>
    setOpen((prev) => {
      const next = mode === 'single' ? new Set() : new Set(prev);
      if (prev.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });
  return (
    <AccordionContext value={{ open, toggle }}>
      <div className={className}>{children}</div>
    </AccordionContext>
  );
}

/** @param {{ value: string, className?: string | ((open: boolean) => string), children: React.ReactNode }} props */
function Item({ value, className = '', children }) {
  const { open } = useAccordion('Item');
  const id = useId();
  const isOpen = open.has(value);
  return (
    <ItemContext value={{ value, isOpen, id }}>
      <div data-state={isOpen ? 'open' : 'closed'} className={typeof className === 'function' ? className(isOpen) : className}>
        {children}
      </div>
    </ItemContext>
  );
}

/**
 * @param {{ headingLevel: 2|3|4, className?: string | ((open: boolean) => string), children: React.ReactNode }} props
 */
function Trigger({ headingLevel, className = '', children }) {
  const { toggle } = useAccordion('Trigger');
  const { value, isOpen, id } = useItem('Trigger');
  const Heading = `h${headingLevel}`;
  return (
    <Heading className="m-0">
      <button
        type="button"
        id={`${id}-trigger`}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        onClick={() => toggle(value)}
        className={typeof className === 'function' ? className(isOpen) : className}
      >
        {children}
      </button>
    </Heading>
  );
}

/** @param {{ className?: string, children: React.ReactNode }} props */
function Panel({ className = '', children }) {
  const { isOpen, id } = useItem('Panel');
  return (
    <div
      id={`${id}-panel`}
      role="region"
      aria-labelledby={`${id}-trigger`}
      inert={!isOpen}
      data-motion="height"
      className={`grid transition-[grid-template-rows] duration-(--duration-button) ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
    >
      {/* Padding lives on the inner element: on the collapsing track it would stay visible at 0fr. */}
      <div className="min-h-0 overflow-hidden">
        <div className={className}>{children}</div>
      </div>
    </div>
  );
}

Accordion.Item = Item;
Accordion.Trigger = Trigger;
Accordion.Panel = Panel;
