import React from 'react';
import {
  CONTACT_METHODS, REGISTRATION, SECTION_IDS, SERVICE_AREAS,
} from '../../content/siteContent';
import useInterestForm from '../../features/registration/useInterestForm';
import shared from '../../styles/shared.module.css';
import ConsentField from './ConsentField';
import SelectField from './SelectField';
import TextField from './TextField';
import styles from './RegistrationForm.module.css';

const { labels, placeholders } = REGISTRATION;

export default function RegistrationForm() {
  const {
    values, errors, status, handleChange, handleSubmit, registerField,
  } = useInterestForm();

  return (
    <section
      id={SECTION_IDS.registration}
      className={styles.registration}
      aria-labelledby="registration-title"
    >
      <div className={shared.container}>
        <h2 id="registration-title" className={shared.sectionHeading}>{REGISTRATION.heading}</h2>
        <p id="registration-helper" className={styles.helper}>{REGISTRATION.helper}</p>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
          noValidate
          aria-describedby="registration-helper"
        >
          <div className={styles.grid}>
            <TextField
              inputRef={registerField('fullName')}
              id="full-name"
              name="fullName"
              label={labels.fullName}
              value={values.fullName}
              placeholder={placeholders.fullName}
              error={errors.fullName}
              onChange={handleChange}
            />
            <TextField
              inputRef={registerField('email')}
              id="email"
              name="email"
              type="email"
              label={labels.email}
              value={values.email}
              placeholder={placeholders.email}
              error={errors.email}
              onChange={handleChange}
            />
            <SelectField
              inputRef={registerField('serviceArea')}
              id="service-area"
              name="serviceArea"
              label={labels.serviceArea}
              value={values.serviceArea}
              placeholder={placeholders.select}
              options={SERVICE_AREAS}
              error={errors.serviceArea}
              onChange={handleChange}
            />
            <SelectField
              inputRef={registerField('contactMethod')}
              id="contact-method"
              name="contactMethod"
              label={labels.contactMethod}
              value={values.contactMethod}
              placeholder={placeholders.select}
              options={CONTACT_METHODS}
              error={errors.contactMethod}
              onChange={handleChange}
            />
          </div>

          <ConsentField
            inputRef={registerField('consent')}
            id="consent"
            name="consent"
            label={labels.consent}
            checked={values.consent}
            error={errors.consent}
            onChange={handleChange}
          />

          <button type="submit" className={`${shared.button} ${styles.submit}`}>
            {REGISTRATION.submitLabel}
          </button>

          <p className={styles.status} role="status">
            {status === 'success' ? REGISTRATION.successMessage : ''}
          </p>
        </form>
      </div>
    </section>
  );
}
