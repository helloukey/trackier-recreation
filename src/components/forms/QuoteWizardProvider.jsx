import { createContext, use, useReducer } from 'react';
import { INITIAL_QUOTE_STATE, quoteWizardReducer } from './quoteWizardReducer.js';

/* Lifts the wizard state into a provider (vercel-composition-patterns state-lift-state): each step reads/dispatches. */
const QuoteWizardContext = createContext(null);

export function QuoteWizardProvider({ children }) {
  const [state, dispatch] = useReducer(quoteWizardReducer, INITIAL_QUOTE_STATE);
  return <QuoteWizardContext value={{ state, dispatch }}>{children}</QuoteWizardContext>;
}

export function useQuoteWizard() {
  const ctx = use(QuoteWizardContext);
  if (!ctx) throw new Error('useQuoteWizard must be used inside <QuoteWizardProvider>');
  return ctx;
}
