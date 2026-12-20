import { useCountUp } from '../../hooks/useCountUp.js';

/* About "Trackier By the Numbers" (T068), measured: #F4F4F4 tiles (407×181, 8px radius, 50px padding) in 3 columns
   50px apart; brand-pink value + suffix over a black label, both 32/40. 1 column ≤767px. */
const fmt = new Intl.NumberFormat('en-US');

function Stat({ stat }) {
  const [ref, value] = useCountUp(stat.value);
  return (
    <li ref={ref} className="rounded-[8px] bg-about-stat px-6 py-5 md:px-[50px] md:py-[43px] text-[26px] leading-[34px] md:text-[32px] md:leading-[40px]">
      <p className="font-medium text-brand-pink tabular-nums">
        <span aria-hidden="true">
          {fmt.format(value)}
          {stat.suffix}
        </span>
        <span className="sr-only">
          {fmt.format(stat.value)}
          {stat.suffix}
        </span>
      </p>
      <p className="font-normal text-black">{stat.label}</p>
    </li>
  );
}

export default function StatCounters({ stats }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3 md:gap-x-[50px] md:gap-y-[50px]">
      {stats.map((s) => (
        <Stat key={s.label} stat={s} />
      ))}
    </ul>
  );
}
