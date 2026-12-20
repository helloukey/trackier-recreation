import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import Picture from '../components/ui/Picture.jsx';
import CenteredHero from '../components/sections/hero/CenteredHero.jsx';
import CtaBand from '../components/sections/CtaBand.jsx';
import FaqSection from '../components/sections/FaqSection.jsx';
import FeatureGrid from '../components/sections/FeatureGrid.jsx';
import QuoteWizard from '../components/forms/QuoteWizard.jsx';
import { pricingFaqs } from '../data/faqs.js';
import { CTA, FAQ_HEADING, FEATURES, HERO, PRICING_TITLE, TRIAL } from '../data/pages/pricing.js';

/*
 * Pricing (T065), inventory §3.4, measured on pricing@1440: navy hero (808px) with H1 62/62 700 white + green
 * accent, subheading, and a white card holding the illustration and the two-step quote wizard; #ECF5FF trial band
 * (208px, H2 34/34 600 heading-ink, bold green "30 Days Free Trial"); 12 feature boxes under the two-colour heading;
 * FAQ; #FFF9E3 "Still Comparing?" band with the person-and-penguin art. No price appears anywhere (FR-017).
 */
export default function PricingPage() {
  return (
    <>
      <title>{PRICING_TITLE}</title>
      <CenteredHero
        id="pricing.hero"
        lead={HERO.lead}
        accent={HERO.accent}
        accentTone="green"
        subheading={<p className="text-[16px] leading-6 font-medium">{HERO.subheading}</p>}
        className="pt-[50px] pb-10 md:pb-[134px] lg:min-h-[808px] lg:pb-10"
      >
        <div className="mt-8 grid items-center gap-8 rounded-tag bg-white p-5 text-left text-black md:grid-cols-2 md:p-10 lg:grid-cols-[1fr_580px]">
          <Picture image={HERO.art} className="mx-auto h-auto w-full max-w-[560px]" />
          <QuoteWizard />
        </div>
      </CenteredHero>

      <section data-section="pricing.trial" aria-labelledby="pricing-trial-title" className="pt-10 pb-10">
        <Container>
          <div className="rounded-tag bg-faq-bg px-5 py-[22px] text-center md:py-[69px] lg:py-[52px]">
            <h2 id="pricing-trial-title" className="text-[26px] leading-[30px] font-semibold text-heading-ink md:text-[34px] md:leading-[34px]">
              {TRIAL.heading}
            </h2>
            <Button variant="trialGreen" href={TRIAL.cta.href} className="mt-6">
              {TRIAL.cta.label}
            </Button>
          </div>
        </Container>
      </section>

      <section data-section="pricing.features" aria-labelledby="pricing-features-title" className="pt-5 pb-10">
        <Container>
          <h2 id="pricing-features-title" className="text-center text-section-headline-sm text-footer-ink md:text-section-headline">
            {FEATURES.heading}
            <br />
            <span className="text-brand-pink">{FEATURES.accent}</span>
          </h2>
          <FeatureGrid kind="iconBox" items={FEATURES.items} className="mt-10 lg:gap-x-10 lg:gap-y-10" />
        </Container>
      </section>

      <FaqSection id="pricing.faq" heading={FAQ_HEADING} items={pricingFaqs} className="pb-[125px] md:pb-[106px]" />

      <CtaBand id="pricing.cta" tone="yellow" labelledBy="pricing-cta-title" className="my-5 grid min-h-[434px] items-center gap-6 px-5 pt-8 text-center md:min-h-[375px] md:px-[50px] lg:items-end lg:grid-cols-[1fr_40%] lg:text-left">
        <div className="pb-8 md:pb-10">
          <h2 id="pricing-cta-title" className="text-[28px] leading-[32px] font-bold text-midnight-navy md:text-[36px] md:leading-[40px]">
            {CTA.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-[640px] text-body text-black lg:mx-0">{CTA.body}</p>
          <Button variant="navyCompact" href={CTA.cta.href} className="mt-6">
            {CTA.cta.label}
          </Button>
        </div>
        {/* Reference shows the art only from 1025px (pricing@768/@375: centred copy, no art). */}
        <div className="hidden lg:block">
          <Picture image={CTA.art} className="mx-auto h-auto w-full max-w-[420px]" />
        </div>
      </CtaBand>
    </>
  );
}
