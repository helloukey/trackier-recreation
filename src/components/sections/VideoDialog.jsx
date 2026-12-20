import { useState } from 'react';
import Dialog from '../ui/Dialog.jsx';

/*
 * "Explore the Platform" modal (FR-027): the reference's public interactive demo video (Vimeo 1163162254).
 * The iframe exists only while the dialog is open (vercel-react-best-practices: bundle-conditional / defer third-party).
 * If the player cannot load (offline/blocked), a link to the video is shown instead (spec edge case).
 * Panel size is provisional (16:9, up to 960px) until the reference popup is captured in T037.
 */
const VIDEO_SRC = 'https://player.vimeo.com/video/1163162254?badge=0&autopause=0&player_id=0&app_id=58479';
const VIDEO_PAGE = 'https://vimeo.com/1163162254';

export default function VideoDialog({ open, onClose, returnFocusRef }) {
  const [failed, setFailed] = useState(false);
  return (
    <Dialog open={open} onClose={onClose} returnFocusRef={returnFocusRef} label="Trackier interactive product demo" panelClassName="w-[min(960px,calc(100vw-2rem))] bg-black">
      <div className="relative aspect-video w-full">
        {/* A cross-origin iframe never fires `error` when the player cannot load, so offline is detected up front. */}
        {failed || !navigator.onLine ? (
          <p className="flex h-full items-center justify-center p-6 text-center text-body text-white">
            The demo video could not load.&nbsp;
            <a href={VIDEO_PAGE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Watch it on Vimeo<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        ) : (
          <iframe
            src={VIDEO_SRC}
            title="Interactive Demo with outo and intro- Graphics"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            onError={() => setFailed(true)}
            className="absolute inset-0 size-full border-0"
          />
        )}
      </div>
    </Dialog>
  );
}
