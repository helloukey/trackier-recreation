import { BestInClassLink, MenuItemLink } from './MenuItemLink.jsx';
import DropdownPanel from './DropdownMenu.jsx';
import { PLATFORM_GROUPS, RESOURCES, WHY_TRACKIER } from '../../data/navigationMenus.js';
import bearArt from '../../assets/shared/group-1261154818.avif';

/*
 * Menu panel contents (desktop mega/dropdown panels and the mobile expanded cards), split into their own chunk:
 * they carry the reference's inline SVG icons and are only needed once a menu opens. SiteHeader preloads this
 * module when the browser is idle after first paint (vercel-react-best-practices: bundle-dynamic-imports, bundle-preload).
 */
/** Platform mega panel content: 30% / 30% / 39% columns in a 22px-radius card (shell.json). */
function PlatformPanel({ onNavigate }) {
  const [essential, builtForYou, bestInClass] = PLATFORM_GROUPS;
  return (
    <div className="flex justify-between overflow-hidden rounded-panel bg-white shadow-(--shadow-menu-panel)">
      {[essential, builtForYou].map((group) => (
        <div key={group.heading} className="w-[30%] p-10">
          <p className="text-item-title leading-none font-bold text-menu-heading">{group.heading}</p>
          <ul className="mt-8 space-y-[21px]">
            {group.items.map((item) => (
              <li key={item.label}>
                <MenuItemLink item={item} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="relative w-[39%] bg-menu-panel-alt px-[70px] py-10">
        <p className="text-item-title leading-none font-bold text-menu-heading">{bestInClass.heading}</p>
        <ul className="relative z-10 mt-7 space-y-[30px]">
          {bestInClass.items.map((item) => (
            <li key={item.label}>
              <BestInClassLink item={item} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
        <img src={bearArt} alt="" aria-hidden="true" width={507} height={160} className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full" />
      </div>
    </div>
  );
}


function MobilePlatform({ onNavigate }) {
  const [essential, builtForYou, bestInClass] = PLATFORM_GROUPS;
  return (
    // 10px corners at this width (pixel-measured on states/shell-mobile-platform@375.png), not the desktop 22px.
    <div className="rounded-tag bg-white p-5">
      <div className="grid gap-x-[34px] gap-y-10 md:grid-cols-2">
        {[essential, builtForYou].map((group) => (
          <div key={group.heading}>
            <p className="text-item-title leading-none font-bold text-menu-heading">{group.heading}</p>
            <ul className="mt-8 space-y-[21px]">
              {group.items.map((item) => (
                <li key={item.label}>
                  <MenuItemLink item={item} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 text-item-title leading-none font-bold text-menu-heading">{bestInClass.heading}</p>
      <ul className="mt-7 space-y-[30px]">
        {bestInClass.items.map((item) => (
          <li key={item.label}>
            <BestInClassLink item={item} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </div>
  );
}


/** @param {{ menu: 'platform'|'resources'|'why-trackier', layout: 'desktop'|'mobile', onNavigate?: () => void }} props */
export default function MenuPanel({ menu, layout, onNavigate }) {
  if (menu === 'platform') return layout === 'mobile' ? <MobilePlatform onNavigate={onNavigate} /> : <PlatformPanel onNavigate={onNavigate} />;
  if (menu === 'resources') return <DropdownPanel items={RESOURCES} shadow="panel" onNavigate={onNavigate} />;
  return <DropdownPanel items={WHY_TRACKIER} shadow="soft" onNavigate={onNavigate} />;
}
