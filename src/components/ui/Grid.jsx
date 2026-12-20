/*
 * The only way grids are built, so reflow is consistent at the reference breakpoints
 * (base ≤767px · md 768–1024px · lg ≥1025px). Class strings are static so Tailwind can see them.
 */
const COLS = {
  base: { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' },
  md: { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4' },
  lg: { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6' },
};
const GAPS = {
  // Measured per section during page work; named so values are not scattered.
  cards: 'gap-5 md:gap-6',
  tiles: 'gap-4',
  logos: 'gap-x-10 gap-y-6',
  footer: 'gap-x-6 gap-y-8',
};

/**
 * @param {{ columns: { base: 1|2|3, md?: number, lg?: number }, gap?: keyof typeof GAPS, as?: string,
 *           className?: string, children: React.ReactNode }} props
 */
export default function Grid({ columns, gap = 'cards', as: Tag = 'div', className = '', children }) {
  const classes = [
    'grid',
    COLS.base[columns.base],
    columns.md ? COLS.md[columns.md] : '',
    columns.lg ? COLS.lg[columns.lg] : '',
    GAPS[gap],
    className,
  ];
  return <Tag className={classes.filter(Boolean).join(' ')}>{children}</Tag>;
}
