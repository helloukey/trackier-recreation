import Accordion from '../ui/Accordion.jsx';
import Container from '../ui/Container.jsx';
import NavLink from '../navigation/NavLink.jsx';

/*
 * FAQ (T029, FR-022), measured on the reference (shared-sections.json):
 * centred H2 (36/36 700 heading-ink); 1050px list of #ECF5FF rows 16px apart (5px radius);
 * question 20/20 600 midnight-navy → electric-blue when open, padding 16px 30px 16px 40px, #007CFF plus/minus;
 * answer 20/25 500 justified, padding 0 32px 17px 40px, inline links #CC3366; first item open by default.
 * ≤767px: question 19px, answer 16px, 10px padding.
 */
function PlusMinus({ open }) {
  return (
    <svg aria-hidden="true" width="16" height="17" viewBox="0 0 16 17" className="shrink-0 fill-faq-icon">
      <rect x="2" y="8" width="12" height="2" rx="1" />
      {open ? null : <rect x="9" y="3" width="12" height="2" rx="1" transform="rotate(90 9 3)" />}
    </svg>
  );
}

function RichParagraph({ parts }) {
  return (
    <p className="whitespace-pre-line">
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          part
        ) : (
          <NavLink key={i} href={part.href} className="text-inline-link">
            {part.text}
          </NavLink>
        ),
      )}
    </p>
  );
}

/** @param {{ id: string, heading: string, items: import('../../data/types.js').FaqItem[], className?: string }} props */
export default function FaqSection({ id, heading, items, className = '' }) {
  const headingId = `${id}-heading`;
  return (
    <section data-section={id} aria-labelledby={headingId} className={className}>
      <Container>
        <h2 id={headingId} className="text-center text-section-headline text-heading-ink">
          {heading}
        </h2>
      </Container>
      <Container width="narrow" className="mt-10">
        <Accordion defaultOpen={[items[0]?.id]} className="space-y-4">
          {items.map((item) => (
            <Accordion.Item key={item.id} value={item.id} className="overflow-hidden rounded-button bg-faq-bg">
              <Accordion.Trigger
                headingLevel={3}
                className={(open) =>
                  `flex w-full items-center justify-between gap-4 p-2.5 text-left text-[19px] leading-[19px] font-semibold md:pt-4 md:pr-[30px] md:pb-4 md:pl-10 md:text-nav md:leading-5 ${open ? 'text-electric-blue' : 'text-midnight-navy'}`
                }
              >
                {item.question}
                <AccordionIcon />
              </Accordion.Trigger>
              <Accordion.Panel className="space-y-4 p-2.5 text-justify text-body-lg-sm leading-[25px] text-midnight-navy md:pt-0 md:pr-8 md:pb-[17px] md:pl-10 md:text-body-lg md:leading-[25px]">
                {item.answer.map((parts, i) => (
                  <RichParagraph key={i} parts={parts} />
                ))}
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}

// Reads the open state from the trigger's aria-expanded via CSS-free composition: rendered inside Trigger,
// it picks state from the nearest Accordion.Item data-state.
function AccordionIcon() {
  return (
    <span className="relative inline-flex">
      <span className="hidden in-data-[state=open]:inline-flex">
        <PlusMinus open />
      </span>
      <span className="inline-flex in-data-[state=open]:hidden">
        <PlusMinus open={false} />
      </span>
    </span>
  );
}
