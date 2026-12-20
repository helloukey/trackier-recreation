import Field, { Select, TextInput } from './Field.jsx';
import PhoneInput from './PhoneInput.jsx';
import { Checkbox, RadioGroup } from './ChoiceControls.jsx';
import ErrorSummary from './ErrorSummary.jsx';
import DemoNotice from './DemoNotice.jsx';
import NavLink from '../navigation/NavLink.jsx';
import { useFormState } from '../../hooks/useFormState.js';
import { DEFAULT_COUNTRY } from '../../data/countries.js';
import { consent, required, validPhone, validWebsite, workEmail } from '../../lib/validation.js';

/*
 * Request Demo form (T059; contracts/forms.md Form A), measured on request-demo@1440: white card (~630px, 20px
 * radius, 1px hairline), two 259px columns 20px apart, placeholder-only fields 52px tall, full-width phone and
 * "Where did you hear About us?" select, two radios with Network pre-selected, consent row, black SUBMIT (20/600, 54px).
 * reCAPTCHA is omitted (FR-031). Nothing is sent: the lifecycle is local (useFormState) and ends in DemoNotice.
 */
const PLATFORM_OPTIONS = [
  'Search Engine (Google, Bing, etc.)',
  'Social Media (LinkedIn, Facebook, Instagram, etc.)',
  'Email Campaign',
  'Referral (Friend, Colleague, or Partner)',
  'Event or Webinar',
  'Other',
];
const ACCOUNT_OPTIONS = [
  { value: 'advertiser', label: 'Trackier For Brands' },
  { value: 'network', label: 'Trackier For Ad Agencies / Network' },
];
const LABELS = { fName: 'First Name', lName: 'Last Name', website: 'Company Website', email: 'Work Email', company: 'Company Name', phone: 'Phone', agree: 'Privacy Policy consent' };
const SCHEMA = {
  fName: [required],
  lName: [required],
  website: [required, validWebsite],
  email: [required, (v, all) => workEmail(v, { website: all.website })],
  company: [required],
  phone: [validPhone],
  agree: [consent],
};
const INITIAL = { fName: '', lName: '', website: '', email: '', company: '', phoneCountry: DEFAULT_COUNTRY, phone: '', platformType: '', accountType: 'network', agree: false };

export default function DemoRequestForm() {
  const { values, setValue, onBlur, errors, showSummary, handleSubmit, status, summaryRef } = useFormState(INITIAL, SCHEMA);

  if (status === 'success') {
    return (
      <div role="status" className="space-y-4 text-center">
        <h2 className="text-[30px] leading-9 font-bold text-hero-navy">Thank you!</h2>
        <p className="text-body">We’ve received your request. Our team will get in touch to schedule your demo.</p>
        <DemoNotice />
      </div>
    );
  }

  const text = (name, placeholder, extra = {}) => (
    <Field id={name} label={`${LABELS[name]} (required)`} labelMode="placeholder" error={errors[name]}>
      <TextInput
        id={name}
        error={errors[name]}
        placeholder={placeholder}
        value={values[name]}
        onChange={(e) => setValue(name, e.target.value)}
        onBlur={() => onBlur(name)}
        {...extra}
      />
    </Field>
  );

  return (
    <form noValidate onSubmit={handleSubmit} aria-label="Request a demo" className="space-y-5">
      {showSummary ? <ErrorSummary ref={summaryRef} errors={Object.fromEntries(Object.keys(SCHEMA).filter((k) => errors[k]).map((k) => [k, errors[k]]))} labels={LABELS} /> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        {text('fName', 'First Name*', { autoComplete: 'given-name' })}
        {text('lName', 'Last Name*', { autoComplete: 'family-name' })}
        {text('website', 'Company Website*', { autoComplete: 'url', inputMode: 'url', spellCheck: false })}
        {text('email', 'Work Email*', { type: 'email', autoComplete: 'email', spellCheck: false })}
      </div>
      {text('company', 'Company Name*', { autoComplete: 'organization' })}
      <Field id="phone" label="Phone" labelMode="placeholder" error={errors.phone}>
        <PhoneInput
          id="phone"
          country={values.phoneCountry}
          onCountryChange={(c) => setValue('phoneCountry', c)}
          error={errors.phone}
          placeholder="XXXX XXXX XX"
          value={values.phone}
          onChange={(e) => setValue('phone', e.target.value)}
          onBlur={() => onBlur('phone')}
        />
      </Field>
      <Field id="platformType" label="Where did you hear About us?" labelMode="placeholder">
        <Select id="platformType" placeholder="Where did you hear About us?" options={PLATFORM_OPTIONS} value={values.platformType} onChange={(e) => setValue('platformType', e.target.value)} />
      </Field>
      <RadioGroup name="accountType" legend="Account type" legendMode="hidden" options={ACCOUNT_OPTIONS} value={values.accountType} onChange={(v) => setValue('accountType', v)} className="border-b border-footer-gray/60 pb-8" />
      <Checkbox id="agree" checked={values.agree} onChange={(v) => setValue('agree', v)} error={errors.agree}>
        I agree to the{' '}
        <NavLink href="/privacy-policy" className="text-inline-link">
          Privacy Policy
        </NavLink>{' '}
        and user agreement and to receive email content from Trackier
      </Checkbox>
      <button type="submit" disabled={status === 'submitting'} className="min-h-[54px] w-full rounded-button bg-black px-3 text-[20px] leading-[30px] font-semibold text-white disabled:opacity-80">
        {status === 'submitting' ? 'Please wait…' : 'SUBMIT'}
      </button>
    </form>
  );
}
