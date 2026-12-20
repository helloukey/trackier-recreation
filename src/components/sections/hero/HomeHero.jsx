import Button from '../../ui/Button.jsx';
import Container from '../../ui/Container.jsx';
import Eyebrow from '../../ui/Eyebrow.jsx';
import Picture from '../../ui/Picture.jsx';
import Reveal from '../../ui/Reveal.jsx';
import { useRotatingWord } from '../../../hooks/useRotatingWord.js';
import { useVideoDialog } from '../../../hooks/useVideoDialog.js';

/*
 * Home hero (T037), measured on home@1440 (computed.json): navy band 606px under the 83px header; eyebrow at y133;
 * H1 68/74.8 700 frost-blue (38px ≤767px) with the rotating accent word on its own line; body 20/30 500 white,
 * justified, 699px wide; Book a Demo (graphite, hover text green) + Explore the Platform (outline white → video).
 * Right: the dashboard-and-fox visual (zoomIn), foliage decor at the band's bottom edge.
 */
export default function HomeHero({ content }) {
  const { eyebrow, lead, rotatingWords, body, primaryCta, secondaryCta, visual, decor } = content;
  const index = useRotatingWord(rotatingWords.length);
  const { openVideo } = useVideoDialog();
  const word = rotatingWords[index];
  return (
    <section data-section="home.hero" aria-labelledby="home-hero-title" className="relative overflow-hidden bg-hero-navy">
      <img src={decor.src} alt="" aria-hidden="true" width={decor.width} height={decor.height} className="pointer-events-none absolute right-0 bottom-0 h-auto w-[89%] max-w-none" />
      <Container className="relative grid items-center gap-10 pt-[50px] pb-[170px] md:pb-[122px] lg:pb-16 lg:grid-cols-[699px_1fr] lg:gap-12 lg:pb-[100px]">
        <div>
          <Eyebrow tone="onDark">{eyebrow}</Eyebrow>
          <h1 id="home-hero-title" className="mt-5 text-hero-display-sm text-frost-blue md:text-hero-display">
            {lead}
            <br />
            {/* Screen readers get the full H1 with the first word; the visual word rotates silently (aria-live off). */}
            <span key={word.text} aria-hidden={index !== 0} className="inline-block animate-[rotate-word_500ms_ease-in-out_both]" style={{ color: word.color }}>
              {word.text}
            </span>
          </h1>
          <p className="mt-5 text-justify text-body-sm text-white md:text-body-lg">{body}</p>
          <div className="mt-5 flex flex-wrap gap-5">
            <Button variant="graphite" href={primaryCta.href}>
              {primaryCta.label}
            </Button>
            <Button variant="outlineLight" onClick={(e) => openVideo(e.currentTarget)} aria-haspopup="dialog">
              {secondaryCta.label}
            </Button>
          </div>
        </div>
        <Reveal effect="zoomIn">
          <Picture image={visual} sizes="(min-width: 1025px) 570px, 100vw" className="mx-auto h-auto w-full max-w-[570px]" />
        </Reveal>
      </Container>
    </section>
  );
}
