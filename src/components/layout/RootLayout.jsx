import { useMemo, useRef, useState } from 'react';
import { Navigate, Outlet, ScrollRestoration, useLocation, useMatches } from 'react-router';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import ChatFab from '../ui/ChatFab.jsx';
import ContactPopupForm from '../forms/ContactPopupForm.jsx';
import VideoDialog from '../sections/VideoDialog.jsx';
import { VideoDialogContext } from '../../hooks/useVideoDialog.js';
import { IN_SCOPE_ROUTES } from '../../lib/links.js';

/*
 * App shell: skip link, SiteHeader (theme per route handle), page outlet, SiteFooter, chat button, shared video dialog.
 * Normalises slash-less in-scope paths to the canonical reference URL (contracts/routes.md).
 */
export default function RootLayout() {
  const { pathname, search, hash } = useLocation();
  const matches = useMatches();
  const headerTheme = matches.findLast((m) => m.handle?.headerTheme)?.handle.headerTheme ?? 'onLight';
  const [videoOpen, setVideoOpen] = useState(false);
  const videoOpener = useRef(null);
  // openVideo(event.currentTarget): the CTA is kept so focus returns to it on close (WebKit does not focus on click).
  const video = useMemo(
    () => ({
      openVideo: (opener) => {
        videoOpener.current = opener instanceof HTMLElement ? opener : null;
        setVideoOpen(true);
      },
    }),
    [],
  );

  if (!pathname.endsWith('/') && IN_SCOPE_ROUTES.includes(`${pathname}/`)) {
    return <Navigate replace to={`${pathname}/${search}${hash}`} />;
  }

  return (
    <VideoDialogContext value={video}>
      <div data-header-theme={headerTheme} className="flex min-h-dvh flex-col">
        {/* Skip link: invisible until focused, so the reference look is unchanged (WCAG 2.4.1; web-design-guidelines). */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-button focus:bg-white focus:px-4 focus:py-3 focus:text-body focus:text-midnight-navy"
        >
          Skip to content
        </a>
        <SiteHeader theme={headerTheme} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          <Outlet />
        </main>
        <SiteFooter />
        <ChatFab>
          <ContactPopupForm />
        </ChatFab>
        <VideoDialog open={videoOpen} onClose={() => setVideoOpen(false)} returnFocusRef={videoOpener} />
        <ScrollRestoration />
      </div>
    </VideoDialogContext>
  );
}
