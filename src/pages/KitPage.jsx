import { useState } from 'react';
import Button, { BUTTON_VARIANTS } from '../components/ui/Button.jsx';
import Eyebrow from '../components/ui/Eyebrow.jsx';
import Container from '../components/ui/Container.jsx';
import Section from '../components/ui/Section.jsx';
import Grid from '../components/ui/Grid.jsx';
import Tabs from '../components/ui/Tabs.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import Carousel from '../components/ui/Carousel.jsx';
import Dialog from '../components/ui/Dialog.jsx';
import Reveal from '../components/ui/Reveal.jsx';

/*
 * DEVELOPMENT-ONLY component kit (registered only when import.meta.env.DEV; tasks T015–T019 acceptance).
 * Shows tokens and primitives for side-by-side review with the reference. Demo labels are kit labels, not site copy.
 */
const COLORS = ['midnight-navy', 'hero-navy', 'deep-ink', 'heading-ink', 'footer-ink', 'graphite-button', 'royal-ink', 'signal-green', 'mint-wash', 'forest-green', 'brand-pink', 'electric-blue', 'ice-blue', 'frost-blue', 'sunflower', 'slate', 'quote-gray', 'hairline', 'pill-border', 'white', 'black'];
const SWATCH = {
  'midnight-navy': 'bg-midnight-navy', 'hero-navy': 'bg-hero-navy', 'deep-ink': 'bg-deep-ink', 'heading-ink': 'bg-heading-ink',
  'footer-ink': 'bg-footer-ink', 'graphite-button': 'bg-graphite-button', 'royal-ink': 'bg-royal-ink', 'signal-green': 'bg-signal-green',
  'mint-wash': 'bg-mint-wash', 'forest-green': 'bg-forest-green', 'brand-pink': 'bg-brand-pink', 'electric-blue': 'bg-electric-blue',
  'ice-blue': 'bg-ice-blue', 'frost-blue': 'bg-frost-blue', sunflower: 'bg-sunflower', slate: 'bg-slate', 'quote-gray': 'bg-quote-gray',
  hairline: 'bg-hairline', 'pill-border': 'bg-pill-border', white: 'bg-white', black: 'bg-black',
};
const TYPE = [
  ['hero-display', 'text-hero-display-sm md:text-hero-display'], ['page-display', 'text-page-display-sm md:text-page-display'], ['showcase-headline', 'text-showcase-headline-sm md:text-showcase-headline'],
  ['split-headline', 'text-split-headline-sm md:text-split-headline'], ['section-headline', 'text-section-headline-sm md:text-section-headline'],
  ['section-headline-soft', 'text-section-headline-soft'], ['title-lg', 'text-title-lg'], ['title', 'text-title'], ['card-title', 'text-card-title'],
  ['item-title', 'text-item-title-sm md:text-item-title'], ['body-lg', 'text-body-lg-sm md:text-body-lg'], ['body', 'text-body'], ['body-sm', 'text-body-sm'],
  ['nav', 'text-nav'], ['button', 'text-button-sm md:text-button'],
];
const ON_DARK = new Set(['graphite', 'outlineLight', 'headerDemo', 'headerTrialOnDark']);

function Heading({ children }) {
  return <h2 className="mt-14 mb-5 text-title text-heading-ink">{children}</h2>;
}

export default function KitPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  return (
    <>
      <title>Component kit (dev only) | Trackier Recreation</title>
      <Container className="py-12">
        <h1 className="text-section-headline-sm md:text-section-headline text-heading-ink">Design system kit</h1>
        <p className="mt-3 text-body text-slate">Development only. Every value comes from DESIGN.md tokens.</p>

        <Heading>Colours</Heading>
        <Grid columns={{ base: 2, md: 4, lg: 6 }} gap="tiles">
          {COLORS.map((c) => (
            <div key={c} className="text-body-sm">
              <div className={`h-16 rounded-button border border-hairline ${SWATCH[c]}`} />
              <p className="mt-1">{c}</p>
            </div>
          ))}
        </Grid>

        <Heading>Type roles (Figtree substitute; mobile sizes ≤767px)</Heading>
        <div className="space-y-4">
          {TYPE.map(([name, cls]) => (
            <p key={name} className={`${cls} text-midnight-navy`}>
              {name}: One Platform-Multiple Solutions
            </p>
          ))}
        </div>

        <Heading>Buttons (measured variants)</Heading>
        <div className="grid gap-4 md:grid-cols-2">
          {Object.keys(BUTTON_VARIANTS).map((v) => (
            <div key={v} className={`flex items-center gap-4 rounded-button p-4 ${ON_DARK.has(v) ? 'bg-hero-navy' : 'border border-hairline'}`}>
              <Button variant={v} href={v === 'learnMore' ? '/ecommerce/' : '/request-demo/'}>{v}</Button>
            </div>
          ))}
        </div>

        <Heading>Eyebrows</Heading>
        <div className="flex flex-wrap gap-4">
          <div className="bg-hero-navy p-4"><Eyebrow tone="onDark">Partner Marketing Platform</Eyebrow></div>
          <div className="p-4"><Eyebrow tone="onLight">Book A Demo</Eyebrow></div>
          <div className="p-4"><Eyebrow tone="onLightCompact">Performance Marketing Software</Eyebrow></div>
        </div>

        <Heading>Tabs (Arrow/Home/End keys)</Heading>
        <Tabs defaultValue="a">
          <Tabs.List label="Kit tabs" className="flex gap-3">
            {['a', 'b', 'c'].map((v) => (
              <Tabs.Tab key={v} value={v} className={(sel) => `rounded-button border border-hairline px-4 py-3 text-body ${sel ? 'bg-ice-blue' : 'bg-white'}`}>
                Tab {v.toUpperCase()}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {['a', 'b', 'c'].map((v) => (
            <Tabs.Panel key={v} value={v} className="mt-3 rounded-button bg-ice-blue p-6 text-body">Panel {v.toUpperCase()}</Tabs.Panel>
          ))}
        </Tabs>

        <Heading>Accordion (first open, single mode)</Heading>
        <Accordion defaultOpen={['q1']} className="max-w-narrow space-y-3">
          {['q1', 'q2', 'q3'].map((q) => (
            <Accordion.Item key={q} value={q} className={(open) => `rounded-button ${open ? 'bg-ice-blue' : 'bg-mint-wash'}`}>
              <Accordion.Trigger headingLevel={3} className={(open) => `flex w-full justify-between px-5 py-4 text-left text-title ${open ? 'text-electric-blue' : 'text-black'}`}>
                Question {q}<span aria-hidden="true">+</span>
              </Accordion.Trigger>
              <Accordion.Panel className="px-5 pb-4 text-body">Answer {q}</Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>

        <Heading>Carousel: horizontal, 5 / 2 per view, 3000/500ms</Heading>
        <Carousel label="Kit logos" autoplayMs={3000} speedMs={500} perView={{ base: 2, md: 3, lg: 5 }}>
          <Carousel.Viewport>
            {Array.from({ length: 8 }, (_, i) => (
              <Carousel.Slide key={i} index={i} total={8} className="px-2">
                <div className="flex h-20 items-center justify-center rounded-button border border-hairline text-body">Logo {i + 1}</div>
              </Carousel.Slide>
            ))}
          </Carousel.Viewport>
        </Carousel>

        <Heading>Carousel: vertical, 3 visible, 5000/300ms</Heading>
        <div className="max-w-xl rounded-tag bg-hero-navy p-4 text-white">
          <Carousel label="Kit testimonials" axis="y" autoplayMs={5000} speedMs={300} perView={{ base: 3 }}>
            <div className="flex gap-4">
              <Carousel.Viewport className="h-72 flex-1">
                {Array.from({ length: 6 }, (_, i) => (
                  <Carousel.Slide key={i} index={i} total={6} className="py-1.5">
                    <div className="h-full rounded-button bg-footer-ink p-4 text-body-sm">Quote {i + 1}</div>
                  </Carousel.Slide>
                ))}
              </Carousel.Viewport>
              <Carousel.Dots className="flex flex-col justify-center gap-2" dotClassName={(on) => `size-2.5 rounded-round ${on ? 'bg-sunflower' : 'bg-slate'}`} />
            </div>
          </Carousel>
        </div>

        <Heading>Dialog (native, focus returns to trigger)</Heading>
        <Button variant="outlineDark" onClick={() => setDialogOpen(true)}>Open dialog</Button>
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} label="Kit dialog" panelClassName="w-[min(620px,calc(100vw-2rem))] rounded-tag bg-white p-10">
          <p className="text-body">Escape, the close button or the backdrop closes this dialog.</p>
        </Dialog>

        <Heading>Reveal (fadeInUp 0/150/300/450ms; zoomIn) — scroll down</Heading>
        <div className="h-[60vh]" />
        <Grid columns={{ base: 1, md: 2, lg: 4 }}>
          {[0, 150, 300, 450].map((d) => (
            <Reveal key={d} effect="fadeInUp" delay={d} className="rounded-button bg-mint-wash p-6 text-body">fadeInUp {d}ms</Reveal>
          ))}
        </Grid>
        <Reveal effect="zoomIn" className="mt-6 rounded-button bg-ice-blue p-6 text-body">zoomIn</Reveal>

        <Heading>Responsive foundation</Heading>
        <Section id="kit.breakpoints" spacing="padded" tone="mint" className="rounded-button">
          <p className="px-6 text-body">
            <span className="md:hidden">Mobile (≤767px)</span>
            <span className="hidden md:inline lg:hidden">Tablet (768–1024px)</span>
            <span className="hidden lg:inline">Desktop (≥1025px)</span>
          </p>
        </Section>
      </Container>
    </>
  );
}
