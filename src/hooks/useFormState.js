import { useCallback, useRef, useState } from 'react';
import { validateField } from '../lib/validation.js';

/**
 * Local form state (T058; contracts/forms.md): values, touched fields, blur + submit validation, and the
 * idle → submitting (1200 ms) → success lifecycle. Nothing is sent or stored. A second submit while submitting is ignored.
 * `schema`: { [field]: validator[] }; validators receive (value, allValues).
 */
export function useFormState(initialValues, schema, { delayMs = 1200 } = {}) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState('idle');
  const busy = useRef(false);
  const summaryRef = useRef(null);

  const errorsFor = useCallback(
    (vals) => Object.fromEntries(Object.entries(schema).map(([k, v]) => [k, validateField(vals[k], v, vals)]).filter(([, msg]) => msg)),
    [schema],
  );
  const allErrors = errorsFor(values);
  const errors = Object.fromEntries(Object.entries(allErrors).filter(([k]) => submitted || touched[k]));

  const setValue = (name, value) => setValues((v) => ({ ...v, [name]: value }));
  const onBlur = (name) => setTouched((t) => (t[name] ? t : { ...t, [name]: true }));

  const handleSubmit = (event) => {
    event?.preventDefault();
    if (busy.current) return;
    setSubmitted(true);
    if (Object.keys(allErrors).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    busy.current = true;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      busy.current = false;
    }, delayMs);
  };

  return { values, setValue, onBlur, errors, showSummary: submitted && Object.keys(allErrors).length > 0, handleSubmit, status, summaryRef };
}
