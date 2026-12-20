import { MenuItemLink } from './MenuItemLink.jsx';

/*
 * Resources / Why Trackier dropdown card (shell.json): 345px white card, 22px radius, 40px padding, rows 71px apart,
 * labels in menu-heading ink. Shadows differ per menu on the reference:
 *   Resources → 0 3px 32px -22px rgba(0,0,0,.5) · Why Trackier → 0 0 10px rgba(0,0,0,.2)
 */
const SHADOWS = {
  panel: 'shadow-(--shadow-menu-panel)',
  soft: 'shadow-(--shadow-menu-dropdown-soft)',
};

/** @param {{ items: import('../../data/types.js').NavItem[], shadow: keyof typeof SHADOWS, onNavigate?: () => void }} props */
export default function DropdownPanel({ items, shadow, onNavigate }) {
  return (
    <ul className={`space-y-[21px] rounded-panel bg-white p-10 ${SHADOWS[shadow]}`}>
      {items.map((item) => (
        <li key={item.label}>
          <MenuItemLink item={item} labelTone="muted" onNavigate={onNavigate} />
        </li>
      ))}
    </ul>
  );
}
