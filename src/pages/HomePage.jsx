import Container from '../components/ui/Container.jsx';
import AwardCtaBand from '../components/sections/AwardCtaBand.jsx';
import FaqSection from '../components/sections/FaqSection.jsx';
import FeatureTabs from '../components/sections/FeatureTabs.jsx';
import IndustryGrid from '../components/sections/IndustryGrid.jsx';
import LogoCarousel from '../components/sections/LogoCarousel.jsx';
import AiAssistantBand from '../components/sections/AiAssistantBand.jsx';
import Accolades from '../components/sections/Accolades.jsx';
import HomeHero from '../components/sections/hero/HomeHero.jsx';
import { ACCOLADES, AI_BAND, CTA, FAQ_HEADING, FEATURES, HERO, HOME_TITLE, INDUSTRIES } from '../data/pages/home.js';
import { CUSTOMER_LOGOS } from '../data/logos.js';
import { homeFaqs } from '../data/faqs.js';
import { AWARD_BADGES, RATINGS } from '../data/accolades.js';
import { HOME_ACCOLADE_TESTIMONIALS } from '../data/testimonials.js';

/* Homepage (T042): inventory §3.1 order; data-section ids = reference/section-map.json `home`. */
export default function HomePage() {
  return (
    <>
      <title>{HOME_TITLE}</title>
      <HomeHero content={HERO} />
      <section data-section="home.logos" aria-label="Customers" className="py-10 md:py-2.5">
        <Container>
          <LogoCarousel logos={CUSTOMER_LOGOS} />
        </Container>
      </section>
      <IndustryGrid content={INDUSTRIES} />
      <FeatureTabs layout="panel" content={FEATURES} />
      <AiAssistantBand content={AI_BAND} />
      <Accolades content={ACCOLADES} ratings={RATINGS} badges={AWARD_BADGES} testimonials={HOME_ACCOLADE_TESTIMONIALS} />
      <AwardCtaBand id="home.cta" height="home" content={CTA} />
      <FaqSection id="home.faq" heading={FAQ_HEADING} items={homeFaqs} className="pt-[50px] pb-24 md:py-[50px]" />
    </>
  );
}
