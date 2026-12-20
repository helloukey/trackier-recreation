import Button from '../components/ui/Button.jsx';
import Container from '../components/ui/Container.jsx';
import InlineSvg from '../components/ui/InlineSvg.jsx';
import Picture from '../components/ui/Picture.jsx';
import RichText from '../components/ui/RichText.jsx';
import CenteredHero from '../components/sections/hero/CenteredHero.jsx';
import CtaBand from '../components/sections/CtaBand.jsx';
import LeaderList from '../components/sections/LeaderList.jsx';
import StatCounters from '../components/sections/StatCounters.jsx';
import CultureCarousel from '../components/sections/CultureCarousel.jsx';
import MilestoneTimeline from '../components/sections/MilestoneTimeline.jsx';
import WhyChooseList from '../components/sections/WhyChooseList.jsx';
import { ABOUT_TITLE, CULTURE, HERO, INNOVATION, JOIN, NUMBERS, STORY, TIMELINE, WHY } from '../data/pages/about.js';

/* About Us (T071), inventory §3.5; data-section ids = reference/section-map.json. H2s 34/34 600 heading-ink, centred. */
const H2 = 'text-center text-[28px] leading-[30px] font-semibold text-heading-ink md:text-[34px] md:leading-[34px]';

export default function AboutPage() {
  return (
    <>
      <title>{ABOUT_TITLE}</title>
      <CenteredHero
        id="about.hero"
        lead={HERO.lead}
        accent={HERO.accent}
        accentTone="sunflower"
        subheading={<RichText parts={HERO.intro} className="mx-auto max-w-[1100px] text-[16px] leading-6 font-normal md:text-[20px] md:leading-[30px]" />}
        className="py-[60px] md:py-[102px] lg:min-h-[434px] lg:py-[87px] [&_h1]:mx-auto [&_h1]:max-w-[700px]"
      />

      <section data-section="about.story" aria-labelledby="about-story-title" className="py-[50px]">
        <Container>
          <h2 id="about-story-title" className={H2}>
            {STORY.heading}
          </h2>
          <h3 className="mt-5 text-center text-[20px] leading-5 font-semibold text-heading-ink">{STORY.subheading}</h3>
          <p className="mx-auto mt-5 max-w-[1100px] text-center text-body-sm text-heading-ink md:text-body-lg">{STORY.body}</p>
          <div className="mt-10">
            <LeaderList leaders={STORY.leaders} />
          </div>
        </Container>
      </section>

      <section data-section="about.numbers" aria-labelledby="about-numbers-title" className="pt-2.5 pb-10">
        <Container>
          <h2 id="about-numbers-title" className={H2}>
            {NUMBERS.heading}
          </h2>
          <div className="mt-8">
            <StatCounters stats={NUMBERS.stats} />
          </div>
        </Container>
      </section>

      <section data-section="about.culture" aria-labelledby="about-culture-title" className="pt-2.5 pb-10 lg:pb-[77px]">
        <Container>
          <h2 id="about-culture-title" className={H2}>
            {CULTURE.heading}
          </h2>
          <p className="mt-4 text-center text-[16px] leading-6 font-semibold text-heading-ink md:text-[20px] md:leading-[30px]">{CULTURE.subheading}</p>
          <div className="mt-8">
            <CultureCarousel slides={CULTURE.slides} label={CULTURE.heading} />
          </div>
        </Container>
      </section>

      <section data-section="about.innovation" aria-labelledby="about-innovation-title" className="pt-2.5 pb-[130px] md:pb-[165px] lg:pb-[105px]">
        <Container className="text-center">
          <h2 id="about-innovation-title" className={H2}>
            {INNOVATION.heading}
          </h2>
          {INNOVATION.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mx-auto mt-5 max-w-[1220px] text-[18px] leading-[30px] font-normal text-heading-ink md:text-[24px] md:leading-[36px]">
              {p}
            </p>
          ))}
        </Container>
      </section>

      <section data-section="about.timeline" aria-labelledby="about-timeline-title" className="bg-about-tint py-[50px]">
        <Container>
          <h2 id="about-timeline-title" className={H2}>
            {TIMELINE.heading}
          </h2>
          <p className="mt-4 text-center text-[16px] leading-6 font-medium text-heading-ink md:text-[20px] md:leading-[30px]">
            {TIMELINE.intro[0]}
            <br />
            {TIMELINE.intro[1]}
          </p>
          <div className="mt-10">
            <MilestoneTimeline milestones={TIMELINE.milestones} />
          </div>
        </Container>
      </section>

      <section data-section="about.why" aria-labelledby="about-why-title" className="pt-[50px] pb-[104px] md:pb-[133px] lg:py-[66px]">
        <Container>
          <h2 id="about-why-title" className={H2}>
            {WHY.heading}
          </h2>
          <div className="mt-10">
            <WhyChooseList points={WHY.points} />
          </div>
        </Container>
      </section>

      <CtaBand id="about.join" tone="pink" labelledBy="about-join-title" className="my-5 grid items-end gap-6 px-5 pt-10 md:grid-cols-[1fr_473px] md:px-[50px] lg:min-h-[441px]">
        <div className="pb-10">
          <h3 id="about-join-title" className="text-[34px] leading-[38px] font-bold text-heading-ink md:text-[42px] md:leading-[42px]">
            {JOIN.heading}
          </h3>
          <p className="mt-4 max-w-[666px] text-body text-heading-ink">{JOIN.body}</p>
          <Button variant="pinkStrong" href={JOIN.cta.href} className="mt-6 inline-flex items-center gap-2">
            {JOIN.cta.label}
            <InlineSvg svg={JOIN.arrow} className="icon-current size-4" />
          </Button>
        </div>
        <Picture image={JOIN.art} className="mx-auto h-auto w-full max-w-[473px]" />
      </CtaBand>
    </>
  );
}
