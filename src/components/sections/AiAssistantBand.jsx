import Button from '../ui/Button.jsx';
import Container from '../ui/Container.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';
import arrowRight from '../../assets/icons/ap-arrow-right.svg?raw';

/*
 * MCP band (T040), measured on home@1440: 417px white band, centred; sparkle; split H2 42px (400 + 700 "AI
 * Assistant"); body 16/24; "Discover Trackier MCP" pill (247×50, 8px radius). The soft pink-to-blue haze behind it
 * is the reference's own (DESIGN.md "Don't" exception: the one glow the reference has), drawn with brand tints.
 */
export default function AiAssistantBand({ content }) {
  const { lead, strong, body, cta, sparkle } = content;
  return (
    <section data-section="home.ai" aria-labelledby="home-ai-title" className="relative overflow-hidden bg-white py-[31px] md:py-12 lg:py-[62px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_60%_at_40%_60%,rgb(255_80_126/0.10),transparent_70%),radial-gradient(40%_60%_at_60%_55%,rgb(53_106_255/0.10),transparent_70%)]" />
      <Container className="relative text-center">
        <InlineSvg svg={sparkle} className="mx-auto h-[46px] w-[52px]" />
        <h2 id="home-ai-title" className="mt-6 text-split-headline-sm text-midnight-navy md:text-split-headline">
          {lead} <strong className="font-bold">{strong}</strong>
        </h2>
        <p className="mx-auto mt-5 max-w-[800px] text-[16px] leading-6 font-medium text-black">{body}</p>
        <Button variant="pill" href={cta.href} className="mt-8 inline-flex items-center gap-2 border-pill-border">
          {cta.label}
          <InlineSvg svg={arrowRight} className="icon-current size-4" />
        </Button>
      </Container>
    </section>
  );
}
