import { useState } from 'react';
import { validate } from '../utils/validators.js';

export function useForm(initial, rules) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => {
      if (!er[name]) return er;
      const next = { ...er };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = (onSubmit) => async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validate(values, rules);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      form.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus('submitting');
    try {
      await onSubmit(values);
      setStatus('success');
      setValues(initial);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const reset = () => { setValues(initial); setErrors({}); setStatus('idle'); };

  return { values, errors, status, onChange, handleSubmit, reset };
}
