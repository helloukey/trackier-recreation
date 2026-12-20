import Button from '../ui/Button.jsx';
import Container from '../ui/Container.jsx';
import Picture from '../ui/Picture.jsx';
import RichText from '../ui/RichText.jsx';

/*
 * Affiliate Platform whitepaper promo + audience band (one reference container, 908px @1440; T053/T054).
 * Whitepaper: #FFF9E3 card, title 42/42 600 heading-ink, copy 20/30 400 heading-ink, green "Explore the Whitepaper"
 * (white text, 5px radius), art right. Audience: midnight-navy card (1280px, 10px radius); H2 42/42 700 with
 * "Built for Marketing" signal green and "and Partnership Teams" #E2EAFF; white copy; fox art bottom right.
 */
export function WhitepaperPromo({ id, content }) {
  const { title, body, cta, image } = content;
  return (
    <section data-section={id} aria-labelledby={`${id}-title`} className="pt-5">
      <Container>
        <div className="grid items-center gap-6 rounded-tag bg-ap-card-yellow p-5 md:px-[50px] md:py-[50px] lg:grid-cols-[1fr_45%] lg:max-[1439px]:py-[78px]">
          <div>
            <h2 id={`${id}-title`} className="text-[30px] leading-[32px] font-semibold text-heading-ink md:text-[42px] md:leading-[42px]">
              {title[0]}
              <br />
              {title[1]}
            </h2>
            <p className="mt-5 text-[18px] leading-[27px] font-normal text-heading-ink md:text-[20px] md:leading-[33px]">{body}</p>
            <Button variant="greenFill" href={cta.href} className="mt-5">
              {cta.label}
            </Button>
          </div>
          <Picture image={image} className="mx-auto h-auto w-full max-w-[470px]" />
        </div>
      </Container>
    </section>
  );
}

export function AudienceBand({ id, content }) {
  const { accent, rest, body, art } = content;
  return (
    <section data-section={id} aria-labelledby={`${id}-title`} className="py-[50px]">
      <Container>
        <div className="relative overflow-hidden rounded-tag bg-midnight-navy px-5 pt-10 pb-[150px] md:px-[60px] md:py-[70px] lg:mr-10">
          <div className="relative z-10 max-w-[708px]">
            <h2 id={`${id}-title`} className="text-[30px] leading-[32px] font-bold md:text-[42px] md:leading-[42px]">
              <span className="text-signal-green">{accent}</span>
              <br />
              <span className="text-ap-lavender">{rest}</span>
            </h2>
            <RichText parts={body} className="mt-5 text-body-sm text-white md:text-body" linkClassName="text-signal-green underline underline-offset-2" />
          </div>
          <Picture image={art} className="pointer-events-none absolute right-0 bottom-0 h-auto w-[300px] md:w-[460px]" />
        </div>
      </Container>
    </section>
  );
}
