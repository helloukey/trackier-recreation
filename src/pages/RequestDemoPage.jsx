import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import Eyebrow from '../components/ui/Eyebrow.jsx';
import InlineSvg from '../components/ui/InlineSvg.jsx';
import Picture from '../components/ui/Picture.jsx';
import RichText from '../components/ui/RichText.jsx';
import DemoRequestForm from '../components/forms/DemoRequestForm.jsx';
import LogoCarousel from '../components/sections/LogoCarousel.jsx';
import TestimonialCarousel from '../components/sections/TestimonialCarousel.jsx';
import { useVideoDialog } from '../hooks/useVideoDialog.js';
import { CUSTOMER_LOGOS } from '../data/logos.js';
import { REQUEST_DEMO_TESTIMONIALS } from '../data/testimonials.js';
import { INTRO, REQUEST_DEMO_TITLE, TESTIMONIALS } from '../data/pages/request-demo.js';

/*
 * Request Demo (T060), inventory §3.6b, measured on request-demo@1440: #FFF9E3 band (948px) — copy column 630px
 * (eyebrow, H1 42/42 700 hero-navy, 20/30 500 copy, green-check benefits, Explore the Platform outline 21px, G2 block)
 * beside the white form card; logo strip (220px); #F5F5F5 testimonials band (520px). Stacks ≤1024px.
 */
export default function RequestDemoPage() {
  const { openVideo } = useVideoDialog();
  return (
    <>
      <title>{REQUEST_DEMO_TITLE}</title>
      <section data-section="request-demo.hero" aria-labelledby="request-demo-title" className="bg-ap-card-yellow py-[60px] md:py-[100px] lg:min-h-[948px] lg:py-20">
        {/* 768–1024px: the reference stacks both columns but keeps each at half width (request-demo@768). */}
        <Container className="grid items-start gap-10 [&>*]:min-w-0 md:[&>*]:w-1/2 lg:grid-cols-[630px_1fr] lg:gap-10 lg:[&>*]:w-auto">
          <div className="lg:pt-2.5">
            <Eyebrow tone="onLight">{INTRO.eyebrow}</Eyebrow>
            <h1 id="request-demo-title" className="mt-7 text-[28px] leading-[31px] font-bold text-hero-navy md:text-[42px] md:leading-[42px]">
              {INTRO.title[0]} {INTRO.title[1]}
            </h1>
            <p className="mt-8 text-body-sm text-hero-navy md:text-body-lg">{INTRO.lead}</p>
            <ul className="mt-6 space-y-2">
              {INTRO.benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-[15px] leading-[22px] md:text-[17px]">
                  <InlineSvg svg={INTRO.check} className="size-5 shrink-0 text-signal-green [&_path]:fill-current" />
                  {b}
                </li>
              ))}
            </ul>
            <RichText parts={INTRO.closing} className="mt-8 text-body-sm text-hero-navy md:text-body-lg" />
            <p className="text-body-sm font-bold text-hero-navy md:text-body-lg">{INTRO.closingStrong}</p>
            <Button variant="outlineDark" onClick={(e) => openVideo(e.currentTarget)} aria-haspopup="dialog" className="mt-6 text-[16px] leading-[16px] font-semibold md:text-[21px] md:leading-[21px]">
              {INTRO.explore}
            </Button>
            <div className="mt-8 flex items-end gap-2 md:mt-12 md:gap-4 lg:flex-wrap lg:gap-6">
              <Picture image={INTRO.rating} className="h-auto w-[50px] shrink-0 md:w-[70px] lg:w-[124px]" />
              <ul className="flex gap-1.5 md:gap-2 lg:flex-wrap lg:gap-3">
                {INTRO.badges.map((b) => (
                  <li key={b.alt}>
                    <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" className="h-[45px] w-auto md:h-[70px] lg:h-[110px]" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* Tablet/mobile card padding follows the reference card height (which also holds the omitted reCAPTCHA, FR-031). */}
          <div className="rounded-[20px] border border-hairline bg-white px-5 py-[50px] md:px-[45px] md:py-[90px] lg:py-[45px]">
            <DemoRequestForm />
          </div>
        </Container>
      </section>

      <section data-section="request-demo.logos" aria-label="Customers" className="py-5 md:py-[30px] lg:min-h-[220px] lg:py-5">
        <Container>
          <LogoCarousel logos={CUSTOMER_LOGOS} />
        </Container>
      </section>

      <section data-section="request-demo.testimonials" aria-labelledby="request-demo-testimonials-title" className="bg-perf-testimonial-band py-[30px] md:py-[70px] lg:min-h-[520px] lg:py-[50px]">
        <Container className="text-center">
          <h2 className="inline-block rounded-tag border border-pill-border bg-white px-6 py-3 text-[20px] leading-5 font-semibold text-midnight-navy">{TESTIMONIALS.tag}</h2>
          <h2 id="request-demo-testimonials-title" className="mt-6 text-[24px] leading-[30px] font-bold text-hero-navy md:text-section-headline">
            {TESTIMONIALS.heading}
          </h2>
        </Container>
        <Container className="mt-6 md:mt-10">
          <TestimonialCarousel testimonials={REQUEST_DEMO_TESTIMONIALS} orientation="horizontal" perView={{ base: 1, md: 1, lg: 3 }} label={TESTIMONIALS.heading} />
        </Container>
      </section>
    </>
  );
}
