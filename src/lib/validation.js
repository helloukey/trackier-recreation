// Pure validators (T057) quoting the reference rules (contracts/forms.md; the reference's own form-validation.js).
// Every validator trims its input and returns an error message, or '' when valid.

export const MESSAGES = {
  required: 'This field is required.',
  workEmail: 'Please enter your work email',
  phone: 'Please enter a valid phone number!',
  website: 'Please enter a valid website',
  consent: 'Please accept the Privacy Policy to continue.',
  email: 'Please enter a valid email address.',
};

/** Free-mail blocklist, verbatim from the reference. */
export const BLOCKED_DOMAINS = [
  'gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.co.in', 'yahoo.co.uk', 'yahoo.in', 'ymail.com', 'rocketmail.com',
  'outlook.com', 'hotmail.com', 'live.com', 'msn.com', 'aol.com', 'icloud.com', 'me.com', 'mac.com', 'protonmail.com',
  'proton.me', 'pm.me', 'mail.com', 'gmx.com', 'zoho.com', 'rediffmail.com', 'email.com', 'example.com', 'test.com', 'abc.com',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(?:\+(\d{1,4})\s?)?(?:\(?\d{2,5}\)?|\d{2,5})(?:[\s.-]?)\d{2,6}[\s.-]?\d{2,6}$/;
const WEBSITE_RE = /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/\S*)?$/;

const trim = (v) => (typeof v === 'string' ? v.trim() : v);
const isBlocked = (domain) => BLOCKED_DOMAINS.includes(domain.toLowerCase());
const websiteDomain = (v) =>
  trim(v)
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0]
    .toLowerCase();

export function required(value) {
  if (Array.isArray(value)) return value.length ? '' : MESSAGES.required;
  if (typeof value === 'boolean') return value ? '' : MESSAGES.required;
  return trim(value ?? '') ? '' : MESSAGES.required;
}

export function validWebsite(value) {
  const v = trim(value ?? '');
  if (!v) return '';
  if (!WEBSITE_RE.test(v) || isBlocked(websiteDomain(v))) return MESSAGES.website;
  return '';
}

/** Work email: reference regex, and not a free-mail domain unless the form holds a valid, non-blocked company website. */
export function workEmail(value, { website } = {}) {
  const v = trim(value ?? '');
  if (!v) return '';
  if (!EMAIL_RE.test(v)) return MESSAGES.workEmail;
  const domain = v.split('@')[1].toLowerCase();
  if (!isBlocked(domain)) return '';
  const hasGoodWebsite = typeof website === 'string' && trim(website) !== '' && validWebsite(website) === '';
  return hasGoodWebsite ? '' : MESSAGES.workEmail;
}

/** Format-only email check (chat popup: the HubSpot domain rules cannot be observed). */
export function email(value) {
  const v = trim(value ?? '');
  if (!v) return '';
  return EMAIL_RE.test(v) ? '' : MESSAGES.email;
}

export function validPhone(value) {
  const v = trim(value ?? '');
  if (!v) return '';
  return PHONE_RE.test(v.replace(/\s+/g, '')) ? '' : MESSAGES.phone;
}

export function consent(value) {
  return value ? '' : MESSAGES.consent;
}

/** Runs a field's validators in order; the first message wins. */
export function validateField(value, validators, values) {
  for (const v of validators) {
    const msg = v(value, values);
    if (msg) return msg;
  }
  return '';
}
