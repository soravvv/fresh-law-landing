import { describe, expect, it } from 'vitest';
import {
  EMPTY_VALUES, MESSAGES, isValidEmail, normalise, validateAll, validateField,
} from './validation';

const VALID = {
  fullName: 'Sample Person',
  email: 'sample@example.com',
  serviceArea: 'Contract review',
  contactMethod: 'Email',
  consent: true,
};

describe('validateField', () => {
  it('requires a full name', () => {
    expect(validateField('fullName', '   ')).toBe(MESSAGES.fullNameRequired);
  });

  it('trims the name before checking 2–80 characters', () => {
    expect(validateField('fullName', ' A ')).toBe(MESSAGES.fullNameLength);
    expect(validateField('fullName', ' Al ')).toBe('');
    expect(validateField('fullName', 'a'.repeat(80))).toBe('');
    expect(validateField('fullName', 'a'.repeat(81))).toBe(MESSAGES.fullNameLength);
  });

  it('separates a missing email from a malformed one', () => {
    expect(validateField('email', '')).toBe(MESSAGES.emailRequired);
    expect(validateField('email', 'sample@')).toBe(MESSAGES.emailInvalid);
  });

  it('only accepts the listed service areas and contact methods', () => {
    expect(validateField('serviceArea', '')).toBe(MESSAGES.serviceArea);
    expect(validateField('serviceArea', 'Tax filing')).toBe(MESSAGES.serviceArea);
    expect(validateField('serviceArea', 'Legal consultation')).toBe('');
    expect(validateField('contactMethod', 'SMS')).toBe(MESSAGES.contactMethod);
    expect(validateField('contactMethod', 'Phone discussion')).toBe('');
  });

  it('requires consent to be ticked', () => {
    expect(validateField('consent', false)).toBe(MESSAGES.consent);
    expect(validateField('consent', true)).toBe('');
  });

  it('ignores unknown fields', () => {
    expect(validateField('unknown', 'x')).toBe('');
  });
});

describe('isValidEmail', () => {
  it.each([
    'sample@example.com',
    'first.last+tag@sub.example.co.in',
    '  padded@example.org  ',
  ])('accepts %s', (value) => {
    expect(isValidEmail(value)).toBe(true);
  });

  it.each([
    'plainaddress',
    'missing-at.example.com',
    'two@@example.com',
    'name@domain',
    'name@domain.c',
    'spaced name@example.com',
  ])('rejects %s', (value) => {
    expect(isValidEmail(value)).toBe(false);
  });
});

describe('validateAll', () => {
  it('reports every field of an empty form', () => {
    expect(Object.keys(validateAll(EMPTY_VALUES))).toEqual([
      'fullName', 'email', 'serviceArea', 'contactMethod', 'consent',
    ]);
  });

  it('returns no errors for valid sample values', () => {
    expect(validateAll(VALID)).toEqual({});
  });
});

describe('normalise', () => {
  it('trims text fields and keeps the rest unchanged', () => {
    expect(normalise({ ...VALID, fullName: '  Sample  ', email: ' a@b.co ' }))
      .toEqual({ ...VALID, fullName: 'Sample', email: 'a@b.co' });
  });
});
