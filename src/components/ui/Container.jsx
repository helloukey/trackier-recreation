/*
 * Content container: boxed at 1320px (FAQ: 1050px), centred, with 20px side gutters (10px at ≤767px).
 * DESIGN.md §Layout; measured innerW in computed.json.
 */
const WIDTHS = {
  site: 'max-w-site',
  narrow: 'max-w-narrow',
};

/** @param {{ width?: keyof typeof WIDTHS, as?: string, className?: string, children: React.ReactNode }} props */
export default function Container({ width = 'site', as: Tag = 'div', className = '', children }) {
  return (
    <Tag className={`mx-auto w-full ${WIDTHS[width]} px-gutter-mobile md:px-gutter ${className}`}>{children}</Tag>
  );
}
