import Button from '../ui/Button.jsx';
import Container from '../ui/Container.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';

/*
 * Industries (T038), measured on home@1440: mint-wash band (1066px) with the centred 36/36 700 heading-ink H2 at
 * y909 (40px in); 3 × 2 cards, title 20/24 700 forest-green, body 18/27 500 justified 360px wide, Learn More
 * (outlined, 36px) — the card turns white on hover (states.json). 1 column at ≤767px. Ends in the jungle-and-fox art.
 */
export default function IndustryGrid({ content }) {
  const { heading, cards, learnMoreArrow, foliage } = content;
  return (
    <section data-section="home.industries" aria-labelledby="home-industries-title" className="bg-mint-wash pt-10">
      <Container>
        <h2 id="home-industries-title" className="mx-auto max-w-[900px] text-center text-section-headline-sm text-heading-ink text-balance md:text-section-headline">
          {heading}
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-[17px] lg:gap-y-5">
          {cards.map((card) => (
            <li key={card.id} className="rounded-tag bg-mint-wash px-[33px] py-6 transition-colors duration-(--duration-button) hover:bg-white">
              <span className="flex size-[50px] items-center justify-center rounded-tag bg-forest-green text-white">
                <InlineSvg svg={card.icon} className="icon-current size-[26px]" />
              </span>
              <h3 className="mt-5 text-card-title text-forest-green">{card.title}</h3>
              <p className="mt-4 text-justify text-body">{card.body}</p>
              <Button variant="learnMore" href={card.href} className="mt-4 inline-flex items-center gap-2">
                Learn More
                <InlineSvg svg={learnMoreArrow} className="size-[22px]" />
              </Button>
            </li>
          ))}
        </ul>
      </Container>
      <img src={foliage.src} alt="" aria-hidden="true" width={foliage.width} height={foliage.height} loading="lazy" decoding="async" className="block h-auto w-full" />
    </section>
  );
}
