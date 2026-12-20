/*
 * Form field kit (T058; FR-031–FR-034). Measured inputs (computed.json): 52px tall (50/44 on Pricing), white, 1px
 * hairline (#E5E6EB) border, 5px radius, 13px padding, 16/24 400 text. Inline errors are linked with
 * aria-describedby and flag the control with aria-invalid.
 * `labelMode`: 'visible' (Pricing: label above) | 'placeholder' (Request Demo: the reference shows only placeholders,
 * so the label is visually hidden but still names the control).
 */
const LABEL = {
  visible: 'mb-2 block text-[16px] leading-6 font-medium text-midnight-navy',
  placeholder: 'sr-only',
};

export const CONTROL =
  'block w-full min-h-[52px] rounded-button border border-hairline bg-white px-[13px] text-[16px] leading-6 font-normal text-black placeholder:text-slate aria-invalid:border-brand-pink';

export function errorId(id) {
  return `${id}-error`;
}

export function controlProps(id, error) {
  return { id, name: id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? errorId(id) : undefined };
}

/** @param {{ id: string, label: string, labelMode?: keyof typeof LABEL, error?: string, className?: string, children: React.ReactNode }} props */
export default function Field({ id, label, labelMode = 'visible', error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={LABEL[labelMode]}>
        {label}
      </label>
      {children}
      {error ? (
        <p id={errorId(id)} className="mt-1 text-[14px] leading-5 font-medium text-inline-link">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({ id, error, className = '', ...rest }) {
  return <input type="text" {...controlProps(id, error)} className={`${CONTROL} ${className}`} {...rest} />;
}

export function TextArea({ id, error, className = '', ...rest }) {
  return <textarea {...controlProps(id, error)} rows={4} className={`${CONTROL} py-3 ${className}`} {...rest} />;
}

export function Select({ id, error, placeholder, options, className = '', ...rest }) {
  return (
    <select {...controlProps(id, error)} className={`${CONTROL} ${className}`} {...rest}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}
