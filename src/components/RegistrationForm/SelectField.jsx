import React from 'react';
import PropTypes from 'prop-types';
import styles from './RegistrationForm.module.css';

export default function SelectField({
  inputRef, id, name, label, value, placeholder, options, error = '', onChange,
}) {
  const errorId = `${id}-error`;
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        <span className={styles.labelText}>{label}</span>
        <select
          ref={inputRef}
          id={id}
          name={name}
          className={`${styles.control} ${styles.select} ${value ? '' : styles.placeholder}`}
          value={value}
          onChange={onChange}
          aria-required="true"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </label>
      {error && <p id={errorId} className={styles.error}>{error}</p>}
    </div>
  );
}

SelectField.propTypes = {
  inputRef: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  error: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};
