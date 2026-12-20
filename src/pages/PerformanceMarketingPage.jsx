import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import Eyebrow from '../components/ui/Eyebrow.jsx';
import Picture from '../components/ui/Picture.jsx';
import RichText from '../components/ui/RichText.jsx';
import ProductHero from '../components/sections/hero/ProductHero.jsx';
import LogoCarousel from '../components/sections/LogoCarousel.jsx';
import FeatureTabs from '../components/sections/FeatureTabs.jsx';
import TestimonialCarousel from '../components/sections/TestimonialCarousel.jsx';
import FeatureGrid from '../components/sections/FeatureGrid.jsx';
import SolutionSlides from '../components/sections/SolutionSlides.jsx';
import IntegrationsBand from '../components/sections/IntegrationsBand.jsx';
import AwardCtaBand from '../components/sections/AwardCtaBand.jsx';
import { CUSTOMER_LOGOS } from '../data/logos.js';
import { PERFORMANCE_TESTIMONIALS } from '../data/testimonials.js';
import { CTA, FEATURES, HERO, INTEGRATIONS, NESTED_TABS, PERFORMANCE_TITLE, SOLUTIONS, TESTIMONIALS, VALUE_STRIP } from '../data/pages/performance.js';

/* Performance Marketing Software (T050): inventory §3.2 order; data-section ids = reference/section-map.json. */
export default function PerformanceMarketingPage() {
  return (
    <>
      <title>{PERFORMANCE_TITLE}</title>
      <ProductHero id="performance.hero" surface="mintGradient" copy="wide" visual={<Picture image={HERO.visual} className="h-auto w-full max-w-[520px]" />}>
        <Eyebrow tone="onLightCompact">{HERO.eyebrow}</Eyebrow>
        <h1 id="performance.hero-title" className="mt-5 text-page-display-sm text-heading-ink md:text-page-display">
          <span className="text-signal-green">{HERO.titleAccent}</span>
          <br />
          {HERO.title}
        </h1>
        {HERO.paragraphs.map((parts, i) => (
          <RichText key={i} parts={parts} className="mt-5 text-justify text-body-sm text-midnight-navy md:text-body-lg" />
        ))}
        <div className="mt-8 flex flex-wrap gap-5">
          <Button variant="dark" href={HERO.requestDemo.href}>
            {HERO.requestDemo.label}
          </Button>
          <Button variant="blue" href={HERO.freeTrial.href}>
            {HERO.freeTrial.label}
          </Button>
        </div>
      </ProductHero>

      <section data-section="performance.logos" aria-label="Customers" className="pt-10 lg:pt-5">
        <Container>
          <LogoCarousel logos={CUSTOMER_LOGOS} />
        </Container>
      </section>
      <section data-section="performance.value" aria-labelledby="performance-value-title" className="pb-5 lg:pb-10">
        <Container className="text-center text-royal-ink">
          <h2 id="performance-value-title" className="text-[22px] leading-[28px] font-bold md:text-[31px] md:leading-[37.2px]">
            {VALUE_STRIP.heading}
          </h2>
          <p className="mt-5 text-[18px] leading-[24px] font-medium md:text-[24px] md:leading-[28.8px]">{VALUE_STRIP.subheading}</p>
        </Container>
      </section>

      <FeatureTabs layout="nested" id="performance.tabs" content={NESTED_TABS} />

      <section data-section="performance.testimonials" aria-labelledby="performance-testimonials-title" className="bg-perf-testimonial-band py-8 lg:min-h-[498px] lg:py-[60px]">
        <Container className="text-center">
          <Button variant="tag" href={TESTIMONIALS.tag.href}>
            {TESTIMONIALS.tag.label}
          </Button>
          <h2 id="performance-testimonials-title" className="mt-6 text-section-headline-sm text-hero-navy md:text-section-headline">
            {TESTIMONIALS.heading}
          </h2>
        </Container>
        <Container className="mt-6 text-left lg:mt-10">
          <TestimonialCarousel testimonials={PERFORMANCE_TESTIMONIALS} orientation="horizontal" label={TESTIMONIALS.heading} />
        </Container>
      </section>

      <section data-section="performance.features" aria-labelledby="performance-features-title" className="pt-[60px] pb-[130px] lg:pb-[100px]">
        <Container>
          <h2 id="performance-features-title" className="text-center text-[26px] leading-[31.2px] font-bold text-royal-ink md:text-[32px] md:leading-[38.4px]">
            {FEATURES.heading}
          </h2>
          <FeatureGrid kind="imageBox" items={FEATURES.items} className="mt-10" />
        </Container>
      </section>

      <SolutionSlides id="performance.solutions" content={SOLUTIONS} />
      <IntegrationsBand id="performance.integrations" content={INTEGRATIONS} />
      <AwardCtaBand id="performance.cta" height="performance" content={CTA} />
    </>
  );
}
