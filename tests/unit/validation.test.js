import { describe, expect, it } from 'vitest';
import { MESSAGES, consent, email, required, validPhone, validWebsite, workEmail } from '../../src/lib/validation.js';

describe('validation (contracts/forms.md)', () => {
  it('required trims and handles arrays/booleans', () => {
    expect(required('  ')).toBe(MESSAGES.required);
    expect(required(' a ')).toBe('');
    expect(required([])).toBe(MESSAGES.required);
    expect(required(['x'])).toBe('');
    expect(required(false)).toBe(MESSAGES.required);
  });
  it('workEmail rejects free-mail unless a valid company website is present', () => {
    expect(workEmail('jane@gmail.com')).toBe(MESSAGES.workEmail);
    expect(workEmail('jane@gmail.com', { website: 'acme.io' })).toBe('');
    expect(workEmail('jane@gmail.com', { website: 'gmail.com' })).toBe(MESSAGES.workEmail);
    expect(workEmail('a@acme.io')).toBe('');
    expect(workEmail('  a@acme.io  ')).toBe('');
    expect(workEmail('not-an-email')).toBe(MESSAGES.workEmail);
  });
  it('validPhone follows the reference regex after removing whitespace', () => {
    expect(validPhone('+91 98765 43210')).toBe('');
    expect(validPhone('555 555 5555')).toBe('');
    expect(validPhone('abc')).toBe(MESSAGES.phone);
    expect(validPhone('')).toBe('');
  });
  it('validWebsite accepts company domains and rejects blocklisted ones', () => {
    expect(validWebsite('acme.io')).toBe('');
    expect(validWebsite('https://www.acme.io/path')).toBe('');
    expect(validWebsite('gmail.com')).toBe(MESSAGES.website);
    expect(validWebsite('acme')).toBe(MESSAGES.website);
    expect(validWebsite('  acme.io  ')).toBe('');
  });
  it('consent and format-only email', () => {
    expect(consent(false)).toBe(MESSAGES.consent);
    expect(consent(true)).toBe('');
    expect(email('jane@gmail.com')).toBe('');
    expect(email('jane@')).toBe(MESSAGES.email);
  });
});
