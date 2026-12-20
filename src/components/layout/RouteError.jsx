import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import Container from '../ui/Container.jsx';

/* Route error boundary (ui-ux-pro-max react "Use error boundaries"). Recreation-specific copy (FR-016). */
export default function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : 'Something went wrong while loading this page.';
  return (
    <Container className="py-section-y-mobile md:py-section-y">
      <title>Something went wrong | Trackier Recreation</title>
      <h1 className="text-section-headline-sm md:text-section-headline text-heading-ink">This page could not be loaded</h1>
      <p className="mt-4 text-body text-quote-gray">{message}</p>
      <Link to="/" className="mt-6 inline-block text-body text-electric-blue underline underline-offset-4">
        Back to homepage
      </Link>
    </Container>
  );
}
