import {
  useCallback, useEffect, useRef, useState,
} from 'react';
import {
  EMPTY_VALUES, FIELD_ORDER, normalise, validateAll, validateField,
} from './validation';

/**
 * Controlled state for the interest form. Nothing is sent or stored: a valid
 * submit only flips `status` to 'success' so the page can confirm locally.
 */
export default function useInterestForm() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [focusTarget, setFocusTarget] = useState(null);
  const fieldRefs = useRef({});

  const registerField = useCallback((name) => (node) => {
    fieldRefs.current[name] = node;
  }, []);

  // Focus after React has rendered the error messages so screen readers
  // announce the field together with its aria-describedby error.
  useEffect(() => {
    if (!focusTarget) return;
    fieldRefs.current[focusTarget]?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  const handleChange = useCallback((event) => {
    const {
      name, type, value, checked,
    } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setValues((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => {
      if (!current[name]) return current;
      const message = validateField(name, nextValue);
      if (message) return { ...current, [name]: message };
      const { [name]: removed, ...rest } = current;
      return rest;
    });
    setStatus('idle');
  }, []);

  const handleSubmit = useCallback((event) => {
    event.preventDefault();
    const nextErrors = validateAll(values);
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name]);
    if (firstInvalid) {
      setStatus('invalid');
      setFocusTarget(firstInvalid);
      return;
    }
    setValues(normalise(values));
    setStatus('success');
  }, [values]);

  return {
    values, errors, status, handleChange, handleSubmit, registerField,
  };
}
