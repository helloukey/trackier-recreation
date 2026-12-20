import Button from '../ui/Button.jsx';
import NavLink from '../navigation/NavLink.jsx';
import Picture from '../ui/Picture.jsx';

/*
 * Affiliate Tracking "Performance Marketing Software" panel (T051). The reference is an Elementor slides widget
 * holding ONE slide (the extra swiper nodes are loop clones), so it never advances: it is rendered as a static panel
 * rather than a carousel (no autoplay to reproduce). Measured: #356AFF, 10px radius, the Trackier wordmark as a
 * contained background watermark; title 46/700 white, copy 20/34 white, four white 245×118 tiles (8px radius,
 * 40px icon, 20/24 500 #0C0C0C label) linking to the reference, outline-white "Explore the Platform" (20/500).
 */
export default function PartnerSlide({ slide }) {
  const { title, body, tiles, cta, watermark } = slide;
  return (
    <div className="relative mt-10 overflow-hidden rounded-tag bg-electric-blue px-5 py-16 text-center text-white md:px-10 md:py-[50px]">
      <img src={watermark.src} alt="" aria-hidden="true" width={watermark.width} height={watermark.height} loading="lazy" decoding="async" className="pointer-events-none absolute inset-x-0 top-1/2 h-auto w-full -translate-y-1/2 opacity-[0.07] brightness-0 invert" />
      <div className="relative">
        <h3 className="text-[30px] leading-9 font-bold md:text-[40px] md:leading-[44px] lg:text-[46px] lg:leading-[55px]">{title}</h3>
        <p className="mx-auto mt-4 max-w-[1100px] text-[16px] leading-[26px] font-medium md:text-[20px] md:leading-[32px]">{body}</p>
        <ul className="mx-auto mt-10 grid max-w-[1100px] grid-cols-2 gap-5 md:max-w-[480px] md:grid-cols-4 md:gap-8 lg:max-w-[1100px] lg:gap-10">
          {tiles.map((t) => (
            <li key={t.label}>
              <NavLink href={t.href} className="flex min-h-[148px] flex-col items-center justify-center gap-4 rounded-[8px] bg-white px-3 py-4 text-[16px] leading-6 md:min-h-[104px] md:gap-3 md:px-2 md:py-3 md:text-[14px] md:leading-[18px] font-medium text-[#0c0c0c] lg:min-h-[118px] lg:gap-4 lg:px-3 lg:py-4 lg:text-[20px] lg:leading-6">
                <Picture image={t.image} className="size-10" />
                {t.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Button variant="outlineLight" href={cta.href} className="mt-10 px-5 text-[20px] leading-5 font-medium lg:mt-[60px]">
          {cta.label}
        </Button>
      </div>
    </div>
  );
}
