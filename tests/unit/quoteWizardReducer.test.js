import { describe, expect, it } from 'vitest';
import { INITIAL_QUOTE_STATE, quoteWizardReducer as r } from '../../src/components/forms/quoteWizardReducer.js';

describe('quote wizard reducer (FR-035)', () => {
  it('gates step 1: needs runPartnerProgram and at least one goal', () => {
    let s = r(INITIAL_QUOTE_STATE, { type: 'next' });
    expect(s.step).toBe(1);
    expect(s.attemptedStep1).toBe(true);
    s = r(s, { type: 'answer', name: 'runPartnerProgram', value: 'Yes' });
    expect(r(s, { type: 'next' }).step).toBe(1);
    s = r(s, { type: 'answer', name: 'goals', value: ['Reduce CPA/CAC'] });
    expect(r(s, { type: 'next' }).step).toBe(2);
  });
  it('Back keeps every answer', () => {
    let s = r(INITIAL_QUOTE_STATE, { type: 'answer', name: 'runPartnerProgram', value: 'No' });
    s = r(s, { type: 'answer', name: 'goals', value: ['Increase Conversions/ROAS'] });
    s = r(s, { type: 'answer', name: 'manageSolution', value: 'Spreadsheets' });
    s = r(r(s, { type: 'next' }), { type: 'back' });
    expect(s.step).toBe(1);
    expect(s.answers).toEqual({ runPartnerProgram: 'No', goals: ['Increase Conversions/ROAS'], manageSolution: 'Spreadsheets', heardFrom: '' });
  });
  it('ignores a second submit while submitting and ends in success', () => {
    const s1 = r(INITIAL_QUOTE_STATE, { type: 'submitting' });
    expect(r(s1, { type: 'submitting' })).toBe(s1);
    expect(r(s1, { type: 'success' }).step).toBe('success');
  });
  it('does not persist anything', () => {
    r(INITIAL_QUOTE_STATE, { type: 'answer', name: 'goals', value: ['x'] });
    expect(INITIAL_QUOTE_STATE.answers.goals).toEqual([]);
  });
});
