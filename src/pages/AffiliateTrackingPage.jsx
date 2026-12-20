import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import Eyebrow from '../components/ui/Eyebrow.jsx';
import Picture from '../components/ui/Picture.jsx';
import RichText from '../components/ui/RichText.jsx';
import ProductHero from '../components/sections/hero/ProductHero.jsx';
import TrackingFeatureRows from '../components/sections/TrackingFeatureRows.jsx';
import PartnerSlide from '../components/sections/PartnerSlide.jsx';
import FaqSection from '../components/sections/FaqSection.jsx';
import { affiliateTrackingFaqs } from '../data/faqs.js';
import { AFFILIATE_TRACKING_TITLE, CTA, CUSTOMERS, FAQ_HEADING, HERO, PARTNERS, TRACKING } from '../data/pages/affiliate-tracking.js';

/* Affiliate Tracking Software (T052), inventory §3.3a; data-section ids = reference/section-map.json. */
const H2 = 'text-center text-[20px] leading-[26px] font-semibold text-midnight-navy md:text-[22px] md:leading-[28px] lg:text-[34px] lg:leading-[40.8px]';
const LEAD = 'mx-auto max-w-[1027px] text-center text-[15px] leading-[24px] font-medium text-slate md:text-[17px] md:leading-[29px] lg:text-[20px] lg:leading-[34px]';

export default function AffiliateTrackingPage() {
  return (
    <>
      <title>{AFFILIATE_TRACKING_TITLE}</title>
      <ProductHero id="affiliate-tracking.hero" surface="mintGradientShort" copy="wide" visual={<Picture image={HERO.visual} className="h-auto w-full max-w-[460px]" />}>
        <Eyebrow tone="onLightCompact">{HERO.eyebrow}</Eyebrow>
        {/* Measured H1: 62/68.2 700, 772px wide (wider than the 733px copy), reference line break after "for". */}
        <h1 id="affiliate-tracking.hero-title" className="mt-5 text-[32px] leading-[36px] font-bold text-heading-ink md:text-page-display md:leading-[68.2px] lg:w-[772px] lg:max-w-none">
          {HERO.title}
          <br />
          <span className="text-signal-green">{HERO.accent}</span>
        </h1>
        <p className="mt-5 text-justify text-body-sm text-hero-navy md:text-body-lg">{HERO.body}</p>
        <div className="mt-8 flex flex-wrap gap-5">
          <Button variant="dark" href={HERO.requestDemo.href}>
            {HERO.requestDemo.label}
          </Button>
          <Button variant="blue" href={HERO.freeTrial.href}>
            {HERO.freeTrial.label}
          </Button>
        </div>
      </ProductHero>

      <section data-section="affiliate-tracking.tracking" aria-labelledby="at-tracking-title" className="pt-[50px] pb-10">
        <Container>
          <h2 id="at-tracking-title" className={H2}>
            {TRACKING.heading[0]}
            <br />
            {TRACKING.heading[1]}
          </h2>
          <p className={`mt-5 ${LEAD}`}>{TRACKING.body}</p>
          <div className="mt-12">
            <TrackingFeatureRows blocks={TRACKING.blocks} />
          </div>
        </Container>
      </section>

      <section data-section="affiliate-tracking.partners" aria-labelledby="at-partners-title" className="pt-10 pb-10">
        <Container>
          <h2 id="at-partners-title" className={H2}>
            {PARTNERS.heading}
          </h2>
          {PARTNERS.paragraphs.map((parts, i) => (
            <RichText key={i} parts={parts} className={`mt-5 ${LEAD}`} />
          ))}
          <PartnerSlide slide={PARTNERS.slide} />
        </Container>
      </section>

      <section data-section="affiliate-tracking.customers" aria-labelledby="at-customers-title" className="bg-ice-blue py-[37px] md:py-[50px] lg:min-h-[431px] lg:py-[70px] lg:max-[1439px]:min-h-[402px] lg:max-[1439px]:py-[55px]">
        <Container className="grid items-center gap-10 lg:grid-cols-[740px_1fr]">
          <div>
            <h2 id="at-customers-title" className="text-[26px] leading-[32px] font-bold text-midnight-navy md:text-[46px] md:leading-[55px]">
              {CUSTOMERS.heading}
            </h2>
            <h2 className="mt-5 text-[18px] leading-[24px] font-bold text-midnight-navy md:text-[22px] md:leading-[26.4px]">{CUSTOMERS.subheading}</h2>
            <Button variant="trialGreen" href={CUSTOMERS.cta.href} className="mt-6 rounded-[6px] px-5 text-[18px] font-normal uppercase">
              {CUSTOMERS.cta.label}
            </Button>
          </div>
          <ul className="grid grid-cols-3 items-center gap-3 md:gap-6">
            {CUSTOMERS.logos.map((l) => (
              <li key={l.alt} className="flex justify-center">
                <img src={l.src} alt={l.alt} width={l.width} height={l.height} loading="lazy" decoding="async" className="h-auto w-full max-w-[90px] md:max-w-[110px] lg:max-w-[150px]" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section data-section="affiliate-tracking.cta" aria-labelledby="at-cta-title" className="py-10 lg:min-h-[498px]">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Picture image={CTA.art} className="mx-auto h-auto w-full max-w-[240px] md:max-w-[460px]" />
          <div>
            <h2 id="at-cta-title" className="text-[26px] leading-[32px] font-bold text-[#04233d] md:text-[32px] md:leading-[38.4px]">
              {CTA.title} <span className="text-signal-green">{CTA.accent}</span>
            </h2>
            <RichText parts={CTA.body} className="mt-4 text-body-sm text-black md:text-body" />
            <Button variant="trialGreen" href={CTA.cta.href} className="mt-6 rounded-[6px] px-5 text-[16px] font-normal uppercase">
              {CTA.cta.label}
            </Button>
          </div>
        </Container>
      </section>

      <FaqSection id="affiliate-tracking.faq" heading={FAQ_HEADING} items={affiliateTrackingFaqs} className="pb-[150px] md:pb-[93px] lg:pb-[112px]" />
    </>
  );
}
