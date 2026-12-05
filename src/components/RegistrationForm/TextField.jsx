import React from 'react';
import PropTypes from 'prop-types';
import styles from './RegistrationForm.module.css';

export default function TextField({
  inputRef, id, name, label, type = 'text', value, placeholder, error = '', onChange,
}) {
  const errorId = `${id}-error`;
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        <span className={styles.labelText}>{label}</span>
        <input
          ref={inputRef}
          id={id}
          name={name}
          type={type}
          className={styles.control}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          autoComplete="off"
          spellCheck={false}
          aria-required="true"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
        />
      </label>
      {error && <p id={errorId} className={styles.error}>{error}</p>}
    </div>
  );
}

TextField.propTypes = {
  inputRef: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['text', 'email']),
  value: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  error: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};
