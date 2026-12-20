import Button from '../ui/Button.jsx';
import Container from '../ui/Container.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';
import Picture from '../ui/Picture.jsx';

/*
 * Affiliate Platform use cases (T053), measured on affiliate-marketing-platform@1440: H2 34/34 600 brand-pink,
 * centred; 2 × 3 cards (640px, 40px padding, 20px radius, 1px hairline border) tinted blue / yellow / green by row;
 * title 34/34 600 black on two lines; 5 disc bullets 18/27 500 50px apart; then the pink "Ready to Scale" card
 * (title 42/42 600 heading-ink, copy 20/30 400, pink Book A Demo with arrow, art right). One column ≤767px.
 */
const TONES = { blue: 'bg-ap-card-blue', yellow: 'bg-ap-card-yellow', green: 'bg-ap-card-green' };

export default function UseCaseGrid({ id, content }) {
  const { heading, cards, ready } = content;
  return (
    <section data-section={id} aria-labelledby={`${id}-title`} className="pt-10">
      <Container>
        <h2 id={`${id}-title`} className="text-center text-[28px] leading-[30px] font-semibold text-brand-pink md:text-[34px] md:leading-[34px]">
          {heading}
        </h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-2">
          {cards.map((card) => (
            <li key={card.id} className={`rounded-[20px] border border-hairline p-5 md:p-10 ${TONES[card.tone]}`}>
              <h3 className="text-[26px] leading-[28px] font-semibold text-black md:text-[34px] md:leading-[34px]">
                {card.title.map((line, i) => (
                  <span key={line}>
                    {i > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </h3>
              <ul className="mt-6 list-disc space-y-[23px] pl-[22px] marker:text-black">
                {card.points.map((point) => (
                  <li key={point} className="text-body-sm md:text-body">
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid items-center gap-6 rounded-[20px] bg-ap-hero-pink p-5 md:grid-cols-[1fr_45%] md:py-10 md:pr-10 md:pl-[50px]">
          <div>
            <h3 className="text-[30px] leading-[32px] font-semibold text-heading-ink md:text-[42px] md:leading-[42px]">
              {ready.title.join(' ')}
            </h3>
            <p className="mt-4 text-[18px] leading-[27px] font-normal text-black md:text-[20px] md:leading-[30px]">{ready.body}</p>
            <Button variant="pink" href={ready.cta.href} className="mt-6 inline-flex items-center gap-2">
              {ready.cta.label}
              <InlineSvg svg={ready.arrow} className="icon-current size-4" />
            </Button>
          </div>
          <Picture image={ready.image} className="h-auto w-full" />
        </div>
      </Container>
    </section>
  );
}
