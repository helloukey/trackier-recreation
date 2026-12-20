import InlineSvg from '../ui/InlineSvg.jsx';

/* About "Why Choose Trackier?" (T069): 5 white cards (1px hairline, 6px radius, icon over 18/27 500 heading-ink text), 3 then 2, centred. */
export default function WhyChooseList({ points }) {
  return (
    <ul className="flex flex-wrap justify-center gap-5 md:gap-[30px]">
      {points.map((p) => (
        <li key={p.text} className="w-full rounded-[6px] border border-hairline bg-white p-5 md:w-[calc((100%-60px)/3)] md:max-w-[370px]">
          <InlineSvg svg={p.icon} className="h-8 w-8" />
          <p className="mt-4 text-[16px] leading-6 font-medium text-heading-ink md:text-[18px] md:leading-[27px]">{p.text}</p>
        </li>
      ))}
    </ul>
  );
}
