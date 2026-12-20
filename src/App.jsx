import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import RootLayout from './components/layout/RootLayout.jsx';
import RouteError from './components/layout/RouteError.jsx';
import HomePage from './pages/HomePage.jsx';
import { ROUTE_LOADERS } from './lib/preload.js';

/*
 * Routes (contracts/routes.md): seven in-scope pages at the reference paths (trailing slash), plus a 404.
 * Home is eager (it holds the LCP); every other page is code-split (vercel-react-best-practices: bundle-dynamic-imports).
 * `handle.headerTheme` drives the header variant (onDark = light text over a navy hero).
 */
const page = (load) => async () => ({ Component: (await load()).default });

const pageRoutes = [
  { index: true, Component: HomePage, handle: { headerTheme: 'onDark' } },
  { path: 'performance-marketing-software/', lazy: page(ROUTE_LOADERS['/performance-marketing-software/']), handle: { headerTheme: 'onLight' } },
  { path: 'affiliate-tracking-software/', lazy: page(ROUTE_LOADERS['/affiliate-tracking-software/']), handle: { headerTheme: 'onLight' } },
  { path: 'affiliate-marketing-platform/', lazy: page(ROUTE_LOADERS['/affiliate-marketing-platform/']), handle: { headerTheme: 'onLight' } },
  { path: 'pricing/', lazy: page(ROUTE_LOADERS['/pricing/']), handle: { headerTheme: 'onDark' } },
  { path: 'about-us/', lazy: page(ROUTE_LOADERS['/about-us/']), handle: { headerTheme: 'onDark' } },
  { path: 'request-demo/', lazy: page(ROUTE_LOADERS['/request-demo/']), handle: { headerTheme: 'onLight' } },
];

// Development-only component kit for reviewing primitives against the reference (tasks T015). Never in production.
const devRoutes = import.meta.env.DEV
  ? [{ path: '__kit/', lazy: page(() => import('./pages/KitPage.jsx')), handle: { headerTheme: 'onLight' } }]
  : [];

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteError,
    children: [
      ...pageRoutes.map((r) => ({ ...r, ErrorBoundary: RouteError })),
      ...devRoutes,
      { path: '*', lazy: page(() => import('./pages/NotFoundPage.jsx')), handle: { headerTheme: 'onLight' } },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
