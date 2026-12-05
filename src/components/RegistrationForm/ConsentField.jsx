import React from 'react';
import PropTypes from 'prop-types';
import styles from './RegistrationForm.module.css';

export default function ConsentField({
  inputRef, id, name, label, checked, error = '', onChange,
}) {
  const errorId = `${id}-error`;
  return (
    <div className={styles.consent}>
      <label className={styles.checkboxLabel} htmlFor={id}>
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="checkbox"
          className={styles.checkbox}
          checked={checked}
          onChange={onChange}
          aria-required="true"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
        />
        <span>{label}</span>
      </label>
      {error && <p id={errorId} className={styles.error}>{error}</p>}
    </div>
  );
}

ConsentField.propTypes = {
  inputRef: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  checked: PropTypes.bool.isRequired,
  error: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};
