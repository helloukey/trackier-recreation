import { CONTROL, controlProps } from './Field.jsx';
import { COUNTRIES } from '../../data/countries.js';

// CONTROL carries w-full, which would beat w-[104px] and push the tel input past narrow viewports.
const DIAL_CONTROL = CONTROL.replace('w-full', '');

/* Country code (native select, India +91 default as on the reference) + tel input; replaces the intl-tel-input widget. */
export default function PhoneInput({ id, country, onCountryChange, error, placeholder, ...rest }) {
  return (
    <div className="flex gap-2">
      <select
        aria-label="Country code"
        value={country}
        onChange={(e) => onCountryChange(e.target.value)}
        className={`${DIAL_CONTROL} w-[104px] shrink-0 px-2`}
      >
        {COUNTRIES.map((c) => (
          <option key={c.iso} value={c.iso}>
            {c.iso} {c.dial}
          </option>
        ))}
      </select>
      <input type="tel" inputMode="tel" autoComplete="tel-national" placeholder={placeholder} {...controlProps(id, error)} className={`${CONTROL} min-w-0`} {...rest} />
    </div>
  );
}
