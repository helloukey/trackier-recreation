import { Suspense, lazy, useEffect } from 'react';
import Button from '../ui/Button.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';
import NavLink from '../navigation/NavLink.jsx';
import MobileNav from '../navigation/MobileNav.jsx';
import { NavMenu } from '../navigation/MegaMenu.jsx';
import { HEADER_CTAS } from '../../data/navigation.js';
import logo from '../../assets/icons/logo.svg?raw';

const loadMenuPanel = () => import('../navigation/MenuPanel.jsx');
const MenuPanel = lazy(loadMenuPanel);

/*
 * Site header (FR-001–FR-003), measured from the reference (reference/measurements/shell.json):
 * static (NOT sticky), 83px at ≥1025px / 64px below; 1320px container with 10px inner padding; logo 189×22;
 * nav 50px after the logo, titles 20/30 500 with 8px 16px padding; Request Demo + Free Trial (gap 20px) flush right.
 * Theme comes from the route (RootLayout data-header-theme): onDark = navy bar, white logo/text;
 * onLight = white bar, navy/blue logo, black text, black-outlined Free Trial.
 */
export default function SiteHeader({ theme }) {
  // Warm the menu-panel chunk once the page is idle, so a first hover opens instantly without costing LCP.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 1500));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const id = idle(() => loadMenuPanel());
    return () => cancel(id);
  }, []);
  return (
    <header className="relative z-30 bg-(--header-bg)">
      <div className="relative mx-auto flex min-h-16 max-w-site items-center p-2.5 lg:min-h-[83px]">
        <NavLink href="/" aria-label="Trackier home" className="flex shrink-0">
          <InlineSvg svg={logo} className="h-[22px] w-[189px]" />
        </NavLink>

        <NavMenu.Root className="ml-[50px] hidden min-w-0 flex-wrap items-center lg:flex">
          <nav aria-label="Main" className="contents">
            <NavMenu.Item id="platform" positioning="container">
              <NavMenu.Trigger>Platform</NavMenu.Trigger>
              <NavMenu.Panel>
                <Suspense fallback={null}>
                  <MenuPanel menu="platform" layout="desktop" />
                </Suspense>
              </NavMenu.Panel>
            </NavMenu.Item>
            <NavLink href="/pricing" className="nav-title px-4 py-2 text-nav leading-[27px] font-medium text-(--nav-text) transition-colors duration-(--duration-button) hover:text-brand-pink">
              Pricing
            </NavLink>
            <NavMenu.Item id="resources">
              <NavMenu.Trigger>Resources</NavMenu.Trigger>
              <NavMenu.Panel>
                <Suspense fallback={null}>
                  <MenuPanel menu="resources" layout="desktop" />
                </Suspense>
              </NavMenu.Panel>
            </NavMenu.Item>
            <NavMenu.Item id="why-trackier">
              <NavMenu.Trigger>Why Trackier</NavMenu.Trigger>
              <NavMenu.Panel>
                <Suspense fallback={null}>
                  <MenuPanel menu="why-trackier" layout="desktop" />
                </Suspense>
              </NavMenu.Panel>
            </NavMenu.Item>
          </nav>
        </NavMenu.Root>

        <div className="ml-auto hidden shrink-0 items-center gap-5 lg:flex">
          <Button variant="headerDemo" href={HEADER_CTAS.requestDemo.href}>
            {HEADER_CTAS.requestDemo.label}
          </Button>
          <Button variant={theme === 'onDark' ? 'headerTrialOnDark' : 'headerTrialOnLight'} href={HEADER_CTAS.freeTrial.href}>
            {HEADER_CTAS.freeTrial.label}
          </Button>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
