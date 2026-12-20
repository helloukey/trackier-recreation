import { Link } from 'react-router';
import Container from '../components/ui/Container.jsx';

/* Unknown in-site URL (spec edge case; contracts/routes.md "Not-found page"). Recreation-specific copy (FR-016). */
export default function NotFoundPage() {
  return (
    <>
      <title>Page not found | Trackier Recreation</title>
      <meta name="robots" content="noindex" />
      <Container className="py-section-y-mobile md:py-section-y">
        <h1 className="text-section-headline-sm md:text-section-headline text-heading-ink">Page not found</h1>
        <p className="mt-4 text-body text-quote-gray">The page you’re looking for isn’t part of this recreation.</p>
        <Link to="/" className="mt-6 inline-block text-body text-electric-blue underline underline-offset-4">
          Back to homepage
        </Link>
      </Container>
    </>
  );
}
