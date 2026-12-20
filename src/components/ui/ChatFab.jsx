import { useRef, useState } from 'react';
import Dialog from './Dialog.jsx';

/*
 * Floating chat button (FR-005), measured: 64×64 deep-ink circle, fixed 24px from the right/bottom, 💬 at 30px.
 * (Emoji glyph kept for fidelity: the reference renders this exact character; see design-review.md deviations.)
 * Opens the contact popup: a 640px box with a 620px grey card and the reference intro line, over an 80% black overlay.
 * The form body (contracts/forms.md Form C) is mounted in T060 via `children`.
 */
export const CHAT_INTRO = "We'd love to hear from you! Please fill out the form and we'll get back to you as soon as possible.";

export default function ChatFab({ children }) {
  const [open, setOpen] = useState(false);
  const fabRef = useRef(null);
  return (
    <>
      <button
        ref={fabRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="fixed right-6 bottom-6 z-30 flex size-(--chat-fab-size) items-center justify-center rounded-round bg-deep-ink text-[30px] leading-[45px] text-white"
      >
        <span aria-hidden="true">💬</span>
        <span className="sr-only">Contact us</span>
      </button>
      {/* Measured (shell.json dialog.box + states/shell-dialog@1440.png): a transparent 640px box carrying the shadow,
          holding a 10px-inset card (620px at 1440, ~10px radius) filled rgb(244,246,248), the embedded form's
          surface. One-off measured colour, so an arbitrary value rather than a token. Height follows the form (T060). */}
      <Dialog open={open} onClose={() => setOpen(false)} returnFocusRef={fabRef} label="Contact Trackier" panelClassName="w-[min(640px,calc(100vw-2rem))] p-2.5 shadow-(--shadow-dialog)">
        <div className="rounded-tag bg-[rgb(244,246,248)] px-[30px] pt-12 pb-[30px]">
          <p className="text-body-sm leading-snug font-normal text-black">{CHAT_INTRO}</p>
          {children}
        </div>
      </Dialog>
    </>
  );
}
