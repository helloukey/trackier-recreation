import { useEffect, useId, useRef, useState } from 'react';
import { CONTROL } from './Field.jsx';

/*
 * Multi-select dropdown (contracts/forms.md Form B `goals`): a disclosure button (aria-expanded/controls) labelled with
 * the placeholder or the chosen options joined by ", ", opening a panel of native checkboxes. Escape or an outside
 * click closes it and returns focus to the button.
 */
export default function CheckboxDropdown({ id, placeholder, options, value, onChange, onBlur, error, chevron }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (focus) => {
      setOpen(false);
      onBlur?.();
      if (focus) buttonRef.current?.focus();
    };
    const onPointer = (e) => {
      if (!rootRef.current?.contains(e.target)) close(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close(true);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onBlur]);

  const toggle = (opt) => onChange(value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={() => setOpen((o) => !o)}
        className={`${CONTROL} flex items-center ${error ? 'border-brand-pink' : ''} justify-between gap-2 text-left`}
      >
        <span className={`truncate ${value.length ? '' : 'text-slate'}`}>{value.length ? value.join(', ') : placeholder}</span>
        <span aria-hidden="true" className={`size-3 shrink-0 transition-transform [&>svg]:size-full ${open ? 'rotate-180' : ''}`} dangerouslySetInnerHTML={{ __html: chevron }} />
      </button>
      {open ? (
        <div id={panelId} className="absolute inset-x-0 top-full z-20 mt-1 rounded-button border border-hairline bg-white p-2 shadow-(--shadow-dialog)">
          {options.map((opt) => (
            <label key={opt} className="flex cursor-pointer items-center gap-2.5 rounded-hairline px-2 py-2 text-[16px] leading-6 hover:bg-ice-blue">
              <input type="checkbox" checked={value.includes(opt)} onChange={() => toggle(opt)} className="size-4 accent-electric-blue" />
              {opt}
            </label>
          ))}
        </div>
      ) : null}
    </div>
  );
}
