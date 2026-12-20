import Picture from '../ui/Picture.jsx';

/*
 * Affiliate Tracking feature rows (T052), measured on affiliate-tracking-software@1440: a white illustration card
 * (500×310, 2px #EDEDED-like hairline, 20px radius) overlapped by a #E5F2FF copy card (690px, 20px radius, offset
 * 30px down and 70px over); title 28/33 600 black, copy 17/25.5 500 rgba(0,0,0,.65) justified. Rows alternate.
 * Stacks (art above copy) ≤1024px.
 */
const ALIGN = {
  imageStart: { row: 'lg:flex-row', copy: 'lg:-ml-[70px]' },
  imageEnd: { row: 'lg:flex-row-reverse', copy: 'lg:-mr-[70px]' },
};

export default function TrackingFeatureRows({ blocks }) {
  return (
    <div className="space-y-[75px] md:space-y-10 lg:space-y-[60px] lg:max-[1439px]:space-y-[95px]">
      {blocks.map((b) => (
        <article key={b.title} className={`flex flex-col items-center lg:items-start lg:justify-center ${ALIGN[b.align].row}`}>
          <div className="w-full max-w-[500px] shrink-0 rounded-[20px] border-2 border-hairline bg-white p-2">
            <Picture image={b.image} className="h-auto w-full" />
          </div>
          <div className={`relative z-10 mt-3 w-full rounded-[20px] bg-ice-blue p-[18px] md:-mt-6 md:p-[50px] lg:mt-[30px] lg:w-[690px] ${ALIGN[b.align].copy}`}>
            <h3 className="text-[20px] leading-[31px] font-semibold text-black md:text-[28px] md:leading-[33px]">{b.title}</h3>
            <p className="mt-5 text-[15px] leading-[22.5px] font-medium text-black/65 md:text-justify md:text-[17px] md:leading-[25.5px]">{b.body}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
