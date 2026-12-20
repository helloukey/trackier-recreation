import Field, { TextArea, TextInput } from './Field.jsx';
import PhoneInput from './PhoneInput.jsx';
import ErrorSummary from './ErrorSummary.jsx';
import DemoNotice from './DemoNotice.jsx';
import { useFormState } from '../../hooks/useFormState.js';
import { DEFAULT_COUNTRY } from '../../data/countries.js';
import { email, required, validPhone } from '../../lib/validation.js';

/* Chat popup form (T060; contracts/forms.md Form C): Full Name*, Email* (format only), Phone (+91), Message, navy Submit. Local only. */
// Field names are chat-prefixed: the popup opens over pages that have their own #email etc. (ids must stay unique).
const LABELS = { chatName: 'Full Name', chatEmail: 'Email', chatPhone: 'Phone Number' };
const SCHEMA = { chatName: [required], chatEmail: [required, email], chatPhone: [validPhone] };
const INITIAL = { chatName: '', chatEmail: '', phoneCountry: DEFAULT_COUNTRY, chatPhone: '', chatMessage: '' };

export default function ContactPopupForm() {
  const { values, setValue, onBlur, errors, showSummary, handleSubmit, status, summaryRef } = useFormState(INITIAL, SCHEMA);
  if (status === 'success') {
    return (
      <div role="status" className="mt-6 space-y-4 text-center">
        <h2 className="text-[24px] leading-8 font-bold text-midnight-navy">Thank you!</h2>
        <DemoNotice />
      </div>
    );
  }
  return (
    <form noValidate onSubmit={handleSubmit} aria-label="Contact Trackier" className="mt-6 space-y-4">
      {showSummary ? <ErrorSummary ref={summaryRef} errors={errors} labels={LABELS} /> : null}
      <Field id="chatName" label="Full Name*" error={errors.chatName}>
        <TextInput id="chatName" error={errors.chatName} autoComplete="name" value={values.chatName} onChange={(e) => setValue('chatName', e.target.value)} onBlur={() => onBlur('chatName')} />
      </Field>
      <Field id="chatEmail" label="Email*" error={errors.chatEmail}>
        <TextInput id="chatEmail" type="email" spellCheck={false} autoComplete="email" error={errors.chatEmail} value={values.chatEmail} onChange={(e) => setValue('chatEmail', e.target.value)} onBlur={() => onBlur('chatEmail')} />
      </Field>
      <Field id="chatPhone" label="Phone Number" error={errors.chatPhone}>
        <PhoneInput id="chatPhone" country={values.phoneCountry} onCountryChange={(c) => setValue('phoneCountry', c)} error={errors.chatPhone} value={values.chatPhone} onChange={(e) => setValue('chatPhone', e.target.value)} onBlur={() => onBlur('chatPhone')} />
      </Field>
      <Field id="chatMessage" label="Type your Message">
        <TextArea id="chatMessage" value={values.chatMessage} onChange={(e) => setValue('chatMessage', e.target.value)} />
      </Field>
      <div className="text-center">
        <button type="submit" disabled={status === 'submitting'} className="min-h-11 rounded-button bg-midnight-navy px-8 text-[16px] font-semibold text-white disabled:opacity-80">
          {status === 'submitting' ? 'Please wait…' : 'Submit'}
        </button>
      </div>
    </form>
  );
}
