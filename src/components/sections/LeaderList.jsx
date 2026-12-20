import Picture from '../ui/Picture.jsx';

/* About leadership cards (T069), measured: #4B496B cards 1320×176, 30px apart, ~10px radius; name 22/22 700 sunflower,
   quote 18/27 400 ice-blue (785px), padding 60px; portrait cut-out bottom-right. Stacks on mobile. */
export default function LeaderList({ leaders }) {
  return (
    <ul className="space-y-[30px]">
      {leaders.map((l) => (
        <li key={l.name} className="relative flex flex-col overflow-hidden rounded-tag bg-about-leader px-5 pt-8 md:px-10 lg:min-h-[176px] lg:flex-row lg:items-center lg:px-[60px] lg:py-8">
          <div className="relative z-10 lg:max-w-[785px]">
            <h3 className="text-[20px] leading-[22px] font-bold text-sunflower md:text-[22px]">{l.name}</h3>
            <p className="mt-2.5 text-body-sm font-normal text-ice-blue md:text-[18px] md:leading-[27px]">{l.quote}</p>
          </div>
          <Picture image={l.photo} className="mt-4 ml-auto h-[150px] w-auto self-end md:h-[100px] lg:absolute lg:h-[176px] lg:right-[60px] lg:bottom-0 lg:mt-0" />
        </li>
      ))}
    </ul>
  );
}
