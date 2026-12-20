/* FR-033: shown in every success state. Verbatim from contracts/forms.md. */
export const DEMO_NOTICE =
  'This is a demonstration form on an unofficial recreation of trackier.com. Your details were not sent to Trackier or stored anywhere.';

export default function DemoNotice({ className = '' }) {
  return <p className={`rounded-button bg-ice-blue px-4 py-3 text-[14px] leading-5 text-midnight-navy ${className}`}>{DEMO_NOTICE}</p>;
}
