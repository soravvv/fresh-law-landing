import { CONTACT_METHODS, SERVICE_AREAS } from '../../content/siteContent';

export const NAME_MIN = 2;
export const NAME_MAX = 80;

/** Field order drives which invalid field receives focus first. */
export const FIELD_ORDER = ['fullName', 'email', 'serviceArea', 'contactMethod', 'consent'];

export const EMPTY_VALUES = Object.freeze({
  fullName: '',
  email: '',
  serviceArea: '',
  contactMethod: '',
  consent: false,
});

export const MESSAGES = Object.freeze({
  fullNameRequired: 'Enter your full name.',
  fullNameLength: `Full name must be ${NAME_MIN}–${NAME_MAX} characters.`,
  emailRequired: 'Enter your email address.',
  emailInvalid: 'Enter an email address in the format name@example.com.',
  serviceArea: 'Select a service area.',
  contactMethod: 'Select a preferred contact method.',
  consent: 'Tick the box to consent to this interest form.',
});

// Basic syntax only: something@something.tld, no spaces, one "@".
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(value.trim());
}

const validators = {
  fullName(value) {
    const trimmed = value.trim();
    if (trimmed.length === 0) return MESSAGES.fullNameRequired;
    if (trimmed.length < NAME_MIN || trimmed.length > NAME_MAX) return MESSAGES.fullNameLength;
    return '';
  },
  email(value) {
    if (value.trim().length === 0) return MESSAGES.emailRequired;
    return isValidEmail(value) ? '' : MESSAGES.emailInvalid;
  },
  serviceArea(value) {
    return SERVICE_AREAS.includes(value) ? '' : MESSAGES.serviceArea;
  },
  contactMethod(value) {
    return CONTACT_METHODS.includes(value) ? '' : MESSAGES.contactMethod;
  },
  consent(value) {
    return value === true ? '' : MESSAGES.consent;
  },
};

/** Returns an error message for one field, or '' when it is valid. */
export function validateField(name, value) {
  const validator = validators[name];
  return validator ? validator(value) : '';
}

/** Returns an object containing only the fields that have errors. */
export function validateAll(values) {
  return FIELD_ORDER.reduce((errors, name) => {
    const message = validateField(name, values[name]);
    return message ? { ...errors, [name]: message } : errors;
  }, {});
}

/** Trims text values once the form is valid; inputs are otherwise preserved as typed. */
export function normalise(values) {
  return { ...values, fullName: values.fullName.trim(), email: values.email.trim() };
}
