/*
 * About "Our Journey" (T069): a STATIC zigzag of 9 milestones, measured on about-us@1440: white rows (924px wide,
 * 197px tall, 20px radius) alternating left/right; each pairs the copy (title 18/600, body 18/27 400) with a 277px
 * year block (pink #FFA7BE, green #93EDC9, blue #A4BCFF; year 36/700 heading-ink) and the reference's year icon
 * (229px, mint circle + dashed connector). Single column ≤1024px.
 */
const TONES = { pink: 'bg-about-year-pink', green: 'bg-about-year-green', blue: 'bg-about-year-blue' };

export default function MilestoneTimeline({ milestones }) {
  return (
    <ol className="space-y-6 md:space-y-[60px] lg:space-y-[38px]">
      {milestones.map((m, i) => {
        const left = i % 2 === 0;
        return (
          <li key={m.year} className={`flex flex-col items-stretch gap-0 lg:flex-row lg:items-center ${left ? '' : 'lg:flex-row-reverse'}`}>
            <div className={`flex w-full flex-col overflow-hidden rounded-[20px] bg-white lg:w-[924px] ${left ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="flex-1 p-5 md:px-5 md:py-10">
                <h3 className="text-[16px] leading-6 font-semibold text-hero-navy md:text-[18px]">{m.title}</h3>
                <p className="mt-5 text-[15px] leading-6 font-normal text-black md:text-[18px] md:leading-[27px]">{m.body}</p>
              </div>
              <p aria-hidden="true" className={`order-first flex min-h-[44px] items-center justify-center text-[22px] font-bold text-heading-ink md:order-none md:w-[150px] md:shrink-0 md:text-[28px] lg:min-h-[197px] lg:w-[277px] lg:text-[36px] ${TONES[m.tone]}`}>
                {m.year}
              </p>
            </div>
            <img src={m.icon.src} alt="" aria-hidden="true" width={m.icon.width} height={m.icon.height} loading="lazy" decoding="async" className="hidden h-auto w-[229px] lg:block" />
          </li>
        );
      })}
    </ol>
  );
}
