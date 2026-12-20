import { Link } from 'react-router';
import { resolveLink } from '../../lib/links.js';
import { preloadRoute } from '../../lib/preload.js';
import ExternalHint from '../ui/ExternalHint.jsx';

/*
 * The one place links are rendered (contracts/routes.md, FR-010–FR-012):
 * - internal → <Link>, route chunk preloaded on hover/focus (vercel-react-best-practices: bundle-preload)
 * - reference (trackier.com, out of scope) → same tab, as the reference does, with a hidden "(on trackier.com)"
 * - third-party → new tab only where the reference uses target="_blank"
 */
export default function NavLink({ href, newTab, className = '', children, ref, ...rest }) {
  const link = resolveLink(href, { newTab });
  if (link.kind === 'internal') {
    return (
      <Link ref={ref} to={link.href} className={className} onMouseEnter={() => preloadRoute(link.href)} onFocus={() => preloadRoute(link.href)} {...rest}>
        {children}
      </Link>
    );
  }
  const opensNewTab = link.kind === 'third-party' && link.newTab;
  return (
    <a ref={ref} href={link.href} className={className} {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
      {link.kind === 'anchor' ? null : <ExternalHint newTab={opensNewTab} />}
    </a>
  );
}
