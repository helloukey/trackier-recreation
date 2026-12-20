import { createContext, use } from 'react';

/** Opens the shared "Explore the Platform" video dialog from any CTA (FR-027): `openVideo(event.currentTarget)`. Provided by RootLayout. */
export const VideoDialogContext = createContext(null);
export function useVideoDialog() {
  const ctx = use(VideoDialogContext);
  if (!ctx) throw new Error('useVideoDialog must be used inside RootLayout');
  return ctx;
}
