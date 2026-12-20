import Accordion from '../ui/Accordion.jsx';
import Container from '../ui/Container.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';
import Picture from '../ui/Picture.jsx';
import Tabs from '../ui/Tabs.jsx';
import { MOBILE_NAV_QUERY, MOBILE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery.js';

/*
 * Feature tabs, layout "panel" (T039; FR-021), measured on home@1440: centred H2 36/36 700; 5 tab buttons (icon +
 * label 20/24 500, two lines, selected = ice blue); an ice-blue panel: paragraph 20/30 500 justified (628px), three
 * sub-items (pink icon tile, title 18/21.6 600 midnight-navy, text 18/27 500) and the illustration.
 * ≤1024px (reference home@768 is the accordion too): the same content as an accordion, first item open (the reference's mobile markup).
 */
function PanelBody({ tab, variant }) {
  const compact = variant === 'accordion';
  return (
    <div className={compact ? '' : 'grid items-center gap-8 lg:grid-cols-[628px_1fr]'}>
      <div>
        <p className={`text-justify ${compact ? 'text-body-sm' : 'text-body md:text-body-lg'}`}>{tab.body}</p>
        <ul className={compact ? 'mt-4 space-y-3' : 'mt-6 space-y-6'}>
          {tab.items.map((item) => (
            <li key={item.title} className="flex gap-4">
              <InlineSvg svg={item.icon} className={`shrink-0 ${compact ? 'size-[30px]' : 'size-[50px]'}`} />
              <div>
                <h3 className={`font-semibold text-midnight-navy ${compact ? 'text-[15px] leading-[18px]' : 'text-[18px] leading-[21.6px]'}`}>{item.title}</h3>
                <p className={compact ? 'text-body-sm' : 'text-body'}>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {compact ? null : <Picture image={tab.image} className="mx-auto h-auto w-full max-w-[533px]" />}
    </div>
  );
}

function PanelLayout({ content }) {
  const { heading, tabs } = content;
  const isMobile = useMediaQuery(MOBILE_NAV_QUERY);
  return (
    <section data-section="home.features" aria-labelledby="home-features-title" className="pt-[50px] pb-[50px]">
      <Container>
        <h2 id="home-features-title" className="text-center text-section-headline-sm text-heading-ink md:text-section-headline">
          {heading}
        </h2>
        {isMobile ? (
          <Accordion defaultOpen={[tabs[0].id]} className="mt-8 space-y-3">
            {tabs.map((tab) => (
              <Accordion.Item key={tab.id} value={tab.id} className="overflow-hidden rounded-tag bg-ice-blue">
                <Accordion.Trigger headingLevel={3} className={(open) => `flex w-full items-center gap-3 p-4 text-left text-nav font-medium ${open ? 'text-electric-blue' : 'text-black'}`}>
                  {tab.label}
                </Accordion.Trigger>
                <Accordion.Panel className="px-4 pb-6">
                  <PanelBody tab={tab} variant="accordion" />
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        ) : (
          <Tabs defaultValue={tabs[0].id} className="mt-10">
            <Tabs.List label={heading} className="grid grid-cols-5 gap-2.5">
              {tabs.map((tab) => (
                <Tabs.Tab
                  key={tab.id}
                  value={tab.id}
                  className={(selected) => `flex items-center justify-center gap-3 rounded-t-tag px-3 py-3.5 text-left text-nav leading-6 font-medium text-black ${selected ? 'bg-ice-blue' : 'border border-hairline bg-white'}`}
                >
                  <InlineSvg svg={tab.icon} className="size-[50px]" />
                  <span className="max-w-[132px]">{tab.label}</span>
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {tabs.map((tab) => (
              <Tabs.Panel key={tab.id} value={tab.id} className="rounded-b-tag bg-ice-blue px-8 py-10">
                <PanelBody tab={tab} variant="panel" />
              </Tabs.Panel>
            ))}
          </Tabs>
        )}
      </Container>
    </section>
  );
}

/*
 * Layout "nested" (T048, Performance), measured on performance@1440 (pixel rows + computed.json): a 660px vertical
 * tab list — 90px #F1F2F3 rows 10px apart, 18px icon over a 22px/500 title; the selected row is electric blue with
 * white text and shows its 18/27 600 copy — and the tab's 506px dashboard screenshot on the right.
 * ≤1024px the same rows act as an accordion with the dashboard under the open row (one control set, one source).
 */
function NestedLayout({ id, content }) {
  const { label, tabs } = content;
  // Side-by-side from 768 (reference performance@768 keeps the list beside the dashboard); accordion ≤767px.
  const stacked = useMediaQuery(MOBILE_QUERY);
  const row = (open) => `group w-full rounded-tag px-[35px] py-[18px] text-left ${open ? 'bg-electric-blue text-white' : 'bg-perf-tab-off text-midnight-navy'}`;
  const head = (tab, withCopy) => (
    <>
      <InlineSvg svg={tab.icon} className="icon-current h-[18px] w-[22px]" />
      <span className="mt-2 block text-[22px] leading-[30px] font-medium">{tab.title}</span>
      {/* Visual copy in the selected row (reference); kept out of the tab's accessible name — the panel carries it. */}
      {withCopy ? (
        <span aria-hidden="true" className="hidden text-[18px] leading-[27px] font-semibold group-aria-selected:block">
          {tab.body}
        </span>
      ) : null}
    </>
  );
  return (
    <section data-section={id} aria-label={label} className="py-0 lg:py-[19px]">
      <Container>
        {stacked ? (
          <Accordion defaultOpen={[tabs[0].id]} className="space-y-2.5">
            {tabs.map((tab) => (
              <Accordion.Item key={tab.id} value={tab.id}>
                <Accordion.Trigger headingLevel={3} className={(open) => row(open)}>
                  {head(tab, false)}
                </Accordion.Trigger>
                <Accordion.Panel className="pt-2.5">
                  <p className="text-body-sm">{tab.body}</p>
                  <Picture image={tab.image} className="mx-auto mt-4 h-auto w-full max-w-[506px] rounded-tag" />
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        ) : (
          <Tabs defaultValue={tabs[0].id} className="grid grid-cols-[1fr_minmax(0,320px)] items-start gap-6 lg:grid-cols-[660px_1fr] lg:gap-10">
            <Tabs.List label={label} orientation="vertical" className="flex flex-col gap-2.5">
              {tabs.map((tab) => (
                <Tabs.Tab key={tab.id} value={tab.id} className={(selected) => row(selected)}>
                  {head(tab, true)}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {tabs.map((tab) => (
              <Tabs.Panel key={tab.id} value={tab.id} className="flex flex-col items-end gap-5">
                <Picture image={tab.image} className="h-auto w-full max-w-[506px] rounded-tag" />
                <p className="sr-only">{tab.body}</p>
              </Tabs.Panel>
            ))}
          </Tabs>
        )}
      </Container>
    </section>
  );
}

const LAYOUTS = { panel: PanelLayout, nested: NestedLayout };

/** @param {{ layout: keyof typeof LAYOUTS, id?: string, content: object }} props */
export default function FeatureTabs({ layout, ...props }) {
  const Layout = LAYOUTS[layout];
  return <Layout {...props} />;
}
