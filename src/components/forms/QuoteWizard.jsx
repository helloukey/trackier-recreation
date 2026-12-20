import { useRef, useState } from 'react';
import Field, { Select, TextInput } from './Field.jsx';
import PhoneInput from './PhoneInput.jsx';
import { RadioGroup } from './ChoiceControls.jsx';
import CheckboxDropdown from './CheckboxDropdown.jsx';
import ErrorSummary from './ErrorSummary.jsx';
import DemoNotice from './DemoNotice.jsx';
import { QuoteWizardProvider, useQuoteWizard } from './QuoteWizardProvider.jsx';
import { step1Errors } from './quoteWizardReducer.js';
import { required, validPhone, validateField, workEmail } from '../../lib/validation.js';
import chevron from '../../assets/icons/pricing-dropdown-chevron.svg?raw';

/*
 * Pricing quote wizard (T064; contracts/forms.md Form B). No price is ever shown (FR-017). Measured on pricing@1440:
 * fields 580px wide, inputs 50px (3px radius), selects 44px (5px radius), labels 16px; green "Get My Quote".
 * Submitting: "Please wait..." + the specialist note for 1200 ms; success copy verbatim, then DemoNotice.
 */
const GOALS = ['Improve Attribution Accuracy & Reporting', 'Increase Conversions/ROAS', 'Launch Or Scale An Affiliate Program', 'Automate Campaign Tracking', 'Expand Partner Base Or Traffic Sources', 'Reduce CPA/CAC'];
const HEARD = ['Search Engine (Google, Bing, etc.)', 'Social Media (LinkedIn, Facebook, Instagram, etc.)', 'Email Campaign', 'Referral (Friend, Colleague, or Partner)', 'Conference or Event', 'Other'];
const STEP2 = [
  { name: 'fName', label: 'First Name*', placeholder: 'John', validators: [required], autoComplete: 'given-name' },
  { name: 'lName', label: 'Last Name*', placeholder: 'Doe', validators: [required], autoComplete: 'family-name' },
  { name: 'company', label: 'Company Name*', placeholder: 'Company', validators: [required], autoComplete: 'organization' },
];
const LABELS = { runPartnerProgram: 'Partner program', goals: 'Primary goal', fName: 'First Name', lName: 'Last Name', company: 'Company Name', phone: 'Phone', email: 'Business Email' };
// Step 2 rules, hoisted (static; vercel-react-best-practices rendering-hoist). No website field → free mail always rejected.
const STEP2_SCHEMA = { fName: [required], lName: [required], company: [required], phone: [validPhone], email: [required, (v) => workEmail(v)] };
const BTN = 'min-h-[42px] rounded-button px-5 text-button font-semibold';

function StepOne() {
  const { state, dispatch } = useQuoteWizard();
  const summaryRef = useRef(null);
  const { answers } = state;
  const errors = state.attemptedStep1 ? step1Errors(answers) : {};
  const set = (name) => (value) => dispatch({ type: 'answer', name, value });
  const next = (e) => {
    e.preventDefault();
    dispatch({ type: 'next' });
    if (Object.keys(step1Errors(answers)).length) requestAnimationFrame(() => summaryRef.current?.focus());
  };
  return (
    <form noValidate onSubmit={next} aria-label="Get your personalized price estimate, step 1 of 2" className="space-y-5">
      {Object.keys(errors).length ? <ErrorSummary ref={summaryRef} errors={errors} labels={LABELS} /> : null}
      <RadioGroup name="runPartnerProgram" legend="Do you already run/manage a partner program?*" variant="pill" options={[{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }]} value={answers.runPartnerProgram} onChange={set('runPartnerProgram')} error={errors.runPartnerProgram} />
      <Field id="goals" label="What’s your primary goal with Trackier?*" error={errors.goals}>
        <CheckboxDropdown id="goals" placeholder="Select one/more..." options={GOALS} value={answers.goals} onChange={set('goals')} error={errors.goals} chevron={chevron} />
      </Field>
      <Field id="manageSolution" label="How do you manage campaigns and partners?">
        <TextInput id="manageSolution" placeholder="Enter your current solution" value={answers.manageSolution} onChange={(e) => set('manageSolution')(e.target.value)} />
      </Field>
      <Field id="heardFrom" label="How did you hear about Trackier?">
        <Select id="heardFrom" placeholder="Select one…" options={HEARD} value={answers.heardFrom} onChange={(e) => set('heardFrom')(e.target.value)} />
      </Field>
      <button type="submit" className={`${BTN} bg-signal-green text-white`}>
        Get My Quote
      </button>
    </form>
  );
}

function StepTwo() {
  const { state, dispatch } = useQuoteWizard();
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const summaryRef = useRef(null);
  const { contact, status } = state;
  const all = Object.fromEntries(Object.entries(STEP2_SCHEMA).map(([k, v]) => [k, validateField(contact[k], v, contact)]).filter(([, m]) => m));
  const errors = Object.fromEntries(Object.entries(all).filter(([k]) => submitted || touched[k]));
  const set = (name) => (value) => dispatch({ type: 'contact', name, value });
  const blur = (name) => () => setTouched((t) => ({ ...t, [name]: true }));
  const submit = (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setSubmitted(true);
    if (Object.keys(all).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    dispatch({ type: 'submitting' });
    setTimeout(() => dispatch({ type: 'success' }), 1200);
  };
  if (status === 'submitting') {
    return (
      <div role="status" className="space-y-3 py-10 text-center">
        <p className="text-[20px] font-semibold text-midnight-navy">Please wait...</p>
        <p className="text-body">One of our specialists will review your details, prepare a custom proposal tailored to the goals you selected, and reach out to you shortly.</p>
      </div>
    );
  }
  return (
    <form noValidate onSubmit={submit} aria-label="Get your personalized price estimate, step 2 of 2" className="space-y-4">
      {submitted && Object.keys(all).length ? <ErrorSummary ref={summaryRef} errors={errors} labels={LABELS} /> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        {STEP2.map((f) => (
          <Field key={f.name} id={f.name} label={f.label} error={errors[f.name]} className={f.name === 'company' ? 'sm:col-span-2' : ''}>
            <TextInput id={f.name} placeholder={f.placeholder} autoComplete={f.autoComplete} error={errors[f.name]} value={contact[f.name]} onChange={(e) => set(f.name)(e.target.value)} onBlur={blur(f.name)} />
          </Field>
        ))}
      </div>
      <Field id="quote-phone" label="Phone" error={errors.phone}>
        <PhoneInput id="quote-phone" country={contact.phoneCountry} onCountryChange={set('phoneCountry')} placeholder="555 555 5555" error={errors.phone} value={contact.phone} onChange={(e) => set('phone')(e.target.value)} onBlur={blur('phone')} />
      </Field>
      <Field id="email" label="Business Email*" error={errors.email}>
        <TextInput id="email" type="email" spellCheck={false} autoComplete="email" placeholder="name@company.com" error={errors.email} value={contact.email} onChange={(e) => set('email')(e.target.value)} onBlur={blur('email')} />
      </Field>
      <Field id="role" label="Role">
        <TextInput id="role" placeholder="Head of Growth / Performance / Marketing" autoComplete="organization-title" value={contact.role} onChange={(e) => set('role')(e.target.value)} />
      </Field>
      <div className="flex flex-wrap gap-4">
        <button type="button" onClick={() => dispatch({ type: 'back' })} className={`${BTN} border border-midnight-navy bg-white text-midnight-navy`}>
          Back
        </button>
        <button type="submit" className={`${BTN} bg-signal-green text-white`}>
          Request Custom Quote
        </button>
      </div>
    </form>
  );
}

function Success() {
  return (
    <div role="status" className="space-y-4 py-6 text-center">
      <p aria-hidden="true" className="text-[40px] leading-none text-signal-green">
        ✔
      </p>
      <h2 className="text-[28px] leading-8 font-bold text-midnight-navy">Request Received, Thanks!</h2>
      <p className="text-body">
        We’ve Got Your Details And Will Prepare A Bespoke Pricing Proposal Based On Your Goals.
        <br />
        Expect A Tailored Plan That Meets Your Scale And Needs.
      </p>
      <DemoNotice />
    </div>
  );
}

function WizardBody() {
  const { state } = useQuoteWizard();
  if (state.step === 'success') return <Success />;
  return state.step === 1 ? <StepOne /> : <StepTwo />;
}

export default function QuoteWizard() {
  return (
    <QuoteWizardProvider>
      <WizardBody />
    </QuoteWizardProvider>
  );
}
