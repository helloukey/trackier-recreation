import Container from '../ui/Container.jsx';
import InlineSvg from '../ui/InlineSvg.jsx';
import Picture from '../ui/Picture.jsx';

/*
 * Affiliate Platform key features (T053), measured on affiliate-marketing-platform@1440: H2 34/34 600 #1967DC
 * centred; five #F5F8FF panels (1320px, ~16px radius, 60px padding, 40px apart) alternating the art left/right;
 * title 34/34 500 midnight-navy on two lines; copy 20/30 400 #303030 justified (590px); four white bullet rows
 * (1px light-blue border, 8px radius, 54px tall) with the reference's blue icons and 18px text. Stacks ≤1024px.
 */
// DOM order is copy then art; `imageStart` moves the copy after the art from 1025px.
const ALIGN = { imageEnd: '', imageStart: '[&>*:first-child]:order-2' }; // art first at every width (reference @375)

export default function KeyFeatureBlocks({ id, content }) {
  const { heading, blocks } = content;
  return (
    <section data-section={id} aria-labelledby={`${id}-title`} className="pt-10 pb-5">
      <Container>
        <h2 id={`${id}-title`} className="text-center text-[28px] leading-[30px] font-semibold text-ap-features-blue md:text-[34px] md:leading-[34px]">
          {heading}
        </h2>
        <div className="mt-10 space-y-10">
          {blocks.map((block) => (
            <article key={block.id} className={`grid items-center gap-8 rounded-[16px] bg-ap-card-blue p-2.5 md:p-[60px] lg:grid-cols-2 lg:gap-5 ${ALIGN[block.align]}`}>
              <div>
                <h3 className="text-[28px] leading-[30px] font-medium text-midnight-navy md:text-[34px] md:leading-[34px]">
                  {block.title[0]}
                  <br />
                  {block.title[1]}
                </h3>
                <p className="mt-4 text-justify text-[18px] leading-[27px] font-normal whitespace-pre-line text-ap-body md:text-[20px] md:leading-[30px]">{block.body}</p>
                <ul className="mt-4 space-y-2.5">
                  {block.points.map((point) => (
                    <li key={point.text} className="flex min-h-[54px] flex-col items-center gap-2 rounded-pill border border-electric-blue/30 bg-white px-3.5 py-4 text-center text-[16px] leading-6 font-medium text-black md:flex-row md:gap-3 md:py-2 md:text-left md:text-[18px]">
                      <InlineSvg svg={point.icon} className="size-6" />
                      {point.text}
                    </li>
                  ))}
                </ul>
              </div>
              <Picture image={block.image} className="mx-auto h-auto w-full max-w-[590px]" />
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
