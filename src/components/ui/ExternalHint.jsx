// Visually hidden suffix for links that leave the recreation (contracts/routes.md, spec FR-012).
// Invisible, so the reference look is unchanged; screen readers hear where the link goes.
export default function ExternalHint({ newTab }) {
  return <span className="sr-only">{newTab ? ' (opens in a new tab)' : ' (on trackier.com)'}</span>;
}
