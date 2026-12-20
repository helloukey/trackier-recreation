import Container from '../ui/Container.jsx';
import Picture from '../ui/Picture.jsx';

/* Performance "Work With Tools You Know and Trust…" (T049): H2 32/38.4 700 royal-ink centred, intro, the integrations diagram (1033px band @1440). */
export default function IntegrationsBand({ id, content }) {
  const { heading, body, visual } = content;
  return (
    <section data-section={id} aria-labelledby={`${id}-title`} className="py-0 md:py-5 lg:py-[30px]">
      <Container className="text-center">
        <h2 id={`${id}-title`} className="text-[26px] leading-[31.2px] font-bold text-royal-ink md:text-[32px] md:leading-[38.4px]">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[900px] text-body whitespace-pre-line text-slate">{body}</p>
        <Picture image={visual} sizes="(min-width: 1025px) 1300px, 100vw" className="mx-auto mt-4 h-auto w-full lg:max-[1439px]:max-w-[1134px]" />
      </Container>
    </section>
  );
}
