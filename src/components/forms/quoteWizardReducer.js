// Pricing quote wizard state (T063; contracts/forms.md Form B, FR-035). Pure reducer: no persistence, no network.
export const INITIAL_QUOTE_STATE = {
  step: 1,
  answers: { runPartnerProgram: '', goals: [], manageSolution: '', heardFrom: '' },
  contact: { fName: '', lName: '', company: '', phoneCountry: 'IN', phone: '', email: '', role: '' },
  status: 'idle',
  attemptedStep1: false,
};

export function step1Errors(answers) {
  const errors = {};
  if (!answers.runPartnerProgram) errors.runPartnerProgram = 'This field is required.';
  if (!answers.goals.length) errors.goals = 'This field is required.';
  return errors;
}

export function quoteWizardReducer(state, action) {
  switch (action.type) {
    case 'answer':
      return { ...state, answers: { ...state.answers, [action.name]: action.value } };
    case 'contact':
      return { ...state, contact: { ...state.contact, [action.name]: action.value } };
    case 'next':
      // Advances only when step 1 is valid; otherwise flags the attempt so inline errors show.
      return Object.keys(step1Errors(state.answers)).length ? { ...state, attemptedStep1: true } : { ...state, step: 2 };
    case 'back':
      return { ...state, step: 1 }; // every answer is kept
    case 'submitting':
      return state.status === 'submitting' ? state : { ...state, status: 'submitting' };
    case 'success':
      return { ...state, step: 'success', status: 'success' };
    default:
      return state;
  }
}
