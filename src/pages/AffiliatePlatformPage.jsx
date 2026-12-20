import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import Eyebrow from '../components/ui/Eyebrow.jsx';
import Picture from '../components/ui/Picture.jsx';
import RichText from '../components/ui/RichText.jsx';
import ProductHero from '../components/sections/hero/ProductHero.jsx';
import UseCaseGrid from '../components/sections/UseCaseGrid.jsx';
import KeyFeatureBlocks from '../components/sections/KeyFeatureBlocks.jsx';
import { AudienceBand, WhitepaperPromo } from '../components/sections/WhitepaperAudience.jsx';
import FaqSection from '../components/sections/FaqSection.jsx';
import { affiliatePlatformFaqs } from '../data/faqs.js';
import { AFFILIATE_PLATFORM_TITLE, AUDIENCE, FAQ_HEADING, HERO, INTRO, KEY_FEATURES, USE_CASES, WHITEPAPER } from '../data/pages/affiliate-platform.js';

/* Affiliate Marketing Platform (T054): inventory §3.3b order; data-section ids = reference/section-map.json. */
export default function AffiliatePlatformPage() {
  return (
    <>
      <title>{AFFILIATE_PLATFORM_TITLE}</title>
      <ProductHero id="affiliate-platform.hero" surface="pink" copy="narrow" visual={<Picture image={HERO.visual} className="h-auto w-full lg:max-w-[600px]" />}>
        <Eyebrow tone="onLightCompact">{HERO.eyebrow}</Eyebrow>
        <h1 id="affiliate-platform.hero-title" className="mt-5 text-[38px] leading-[42px] font-bold text-heading-ink md:text-page-display md:leading-[68.2px]">
          {/* Natural wrapping, as rendered on the reference at 640px ("All‑in‑one Affiliate / Marketing Platform / …"). */}
          {HERO.lines[0]} <span className="text-brand-pink">{HERO.lines[1]}</span> {HERO.lines[2]}
        </h1>
        <p className="mt-5 text-justify text-body-sm text-hero-navy md:text-body-lg">{HERO.body}</p>
        <div className="mt-8 flex flex-wrap gap-5">
          <Button variant="headerDemo" href={HERO.requestDemo.href} className="px-5">
            {HERO.requestDemo.label}
          </Button>
          <Button variant="greenFill" href={HERO.freeTrial.href}>
            {HERO.freeTrial.label}
          </Button>
        </div>
      </ProductHero>

      <section data-section="affiliate-platform.intro" aria-labelledby="ap-intro-title" className="pt-[50px]">
        <Container className="text-center">
          <h2 id="ap-intro-title" className="text-[28px] leading-[30px] font-semibold text-heading-ink md:text-[34px] md:leading-[34px]">
            {INTRO.heading[0]}
            <br />
            {INTRO.heading[1]}
          </h2>
          <RichText parts={INTRO.body} className="mt-5 text-[18px] leading-[27px] font-normal text-black md:text-[24px] md:leading-[36px]" />
        </Container>
      </section>

      <UseCaseGrid id="affiliate-platform.use-cases" content={USE_CASES} />
      <KeyFeatureBlocks id="affiliate-platform.key-features" content={KEY_FEATURES} />
      <WhitepaperPromo id="affiliate-platform.whitepaper" content={WHITEPAPER} />
      <AudienceBand id="affiliate-platform.audience" content={AUDIENCE} />
      <FaqSection id="affiliate-platform.faq" heading={FAQ_HEADING} items={affiliatePlatformFaqs} className="pt-5 pb-[160px] md:pb-[70px]" />
    </>
  );
}
