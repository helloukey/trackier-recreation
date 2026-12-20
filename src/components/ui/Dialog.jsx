import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useScrollLock } from '../../hooks/useScrollLock.js';

/*
 * Modal dialog on the native <dialog> element (research R11): showModal() gives focus containment, Escape-to-close,
 * an inert background and a backdrop with no dependency. This wrapper adds backdrop-click close and returns focus
 * to the element that opened it (FR-027). Used by the video modal and the chat popup.
 * Overlay: rgba(0,0,0,.8), measured on the reference popup (shell.json).
 */

/**
 * @param {{ open: boolean, onClose: () => void, label?: string, labelledBy?: string, panelClassName?: string,
 *           closeLabel?: string, returnFocusRef?: React.RefObject<HTMLElement | null>, children: React.ReactNode }} props
 * `returnFocusRef`: the trigger to refocus on close. WebKit does not focus a button on click, so
 * `document.activeElement` at open time is <body> there; an explicit trigger ref makes focus return reliable.
 */
export default function Dialog({ open, onClose, label, labelledBy, panelClassName = '', closeLabel = 'Close', returnFocusRef, children }) {
  const ref = useRef(null);
  const opener = useRef(null);
  useScrollLock(open);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      opener.current = document.activeElement;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    const handleClose = () => {
      // Return focus to the trigger even if the browser does not.
      const target = returnFocusRef?.current ?? opener.current;
      if (target instanceof HTMLElement) target.focus();
      if (open) onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [open, onClose, returnFocusRef]);

  // A click on the <dialog> element itself (not its panel) is a click on the backdrop.
  const handleClick = (event) => {
    if (event.target === ref.current) ref.current.close();
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- backdrop click mirrors Escape, which <dialog> already handles natively
    <dialog
      ref={ref}
      aria-label={label}
      aria-labelledby={labelledBy}
      onClick={handleClick}
      className="m-auto max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] overflow-visible overscroll-contain bg-transparent p-0 backdrop:bg-(--overlay-dialog)"
    >
      {open ? (
        <div className={`relative ${panelClassName}`}>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute top-3 right-3 z-10 inline-flex size-8 items-center justify-center rounded-round text-black"
          >
            <X aria-hidden="true" size={18} strokeWidth={2.25} />
            <span className="sr-only">{closeLabel}</span>
          </button>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
