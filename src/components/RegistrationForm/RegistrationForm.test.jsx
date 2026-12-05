import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';
import { MESSAGES } from '../../features/registration/validation';
import RegistrationForm from './RegistrationForm';

const SUCCESS = 'Your interest form has passed validation. No information has been sent.';

async function fillValid(user) {
  await user.type(screen.getByLabelText('Full name'), 'Sample Person');
  await user.type(screen.getByLabelText('Email address'), 'sample@example.com');
  await user.selectOptions(screen.getByLabelText('Service area'), 'Contract review');
  await user.selectOptions(screen.getByLabelText('Preferred contact method'), 'Email');
  await user.click(screen.getByLabelText('I consent to this interest form.'));
}

describe('RegistrationForm', () => {
  let fetchSpy;

  beforeEach(() => {
    fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the heading, helper and labelled required fields', () => {
    render(<RegistrationForm />);
    expect(screen.getByRole('heading', { level: 2, name: 'Register your interest' })).toBeInTheDocument();
    expect(screen.getByText('All fields are required.')).toBeInTheDocument();
    ['Full name', 'Email address', 'Service area', 'Preferred contact method'].forEach((label) => {
      expect(screen.getByLabelText(label)).toHaveAttribute('aria-required', 'true');
    });
    expect(screen.getByRole('button', { name: 'Submit interest' })).toBeInTheDocument();
  });

  it('shows accessible errors for an empty form and focuses the first field (T07)', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);
    await user.click(screen.getByRole('button', { name: 'Submit interest' }));

    const name = screen.getByLabelText('Full name');
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription(MESSAGES.fullNameRequired);
    expect(screen.getByLabelText('Email address')).toHaveAccessibleDescription(MESSAGES.emailRequired);
    expect(screen.getByLabelText('Service area')).toHaveAccessibleDescription(MESSAGES.serviceArea);
    expect(screen.getByLabelText('Preferred contact method')).toHaveAccessibleDescription(MESSAGES.contactMethod);
    expect(screen.getByLabelText('I consent to this interest form.')).toHaveAccessibleDescription(MESSAGES.consent);
    expect(screen.getByRole('status')).toHaveTextContent('');
  });

  it('rejects an invalid email, keeps inputs and shows no success (T08)', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);
    await fillValid(user);
    const email = screen.getByLabelText('Email address');
    await user.clear(email);
    await user.type(email, 'sample@invalid');
    await user.click(screen.getByRole('button', { name: 'Submit interest' }));

    expect(email).toHaveFocus();
    expect(email).toHaveAccessibleDescription(MESSAGES.emailInvalid);
    expect(email).toHaveValue('sample@invalid');
    expect(screen.getByLabelText('Full name')).toHaveValue('Sample Person');
    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument();
  });

  it('rejects a one-character name (T09)', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);
    await fillValid(user);
    const name = screen.getByLabelText('Full name');
    await user.clear(name);
    await user.type(name, ' A ');
    await user.click(screen.getByRole('button', { name: 'Submit interest' }));

    expect(name).toHaveFocus();
    expect(name).toHaveAccessibleDescription(MESSAGES.fullNameLength);
    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument();
  });

  it('requires consent (T10)', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);
    await fillValid(user);
    const consent = screen.getByLabelText('I consent to this interest form.');
    await user.click(consent);
    await user.click(screen.getByRole('button', { name: 'Submit interest' }));

    expect(consent).toHaveFocus();
    expect(consent).toHaveAccessibleDescription(MESSAGES.consent);
    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument();
  });

  it('confirms valid sample values locally without sending anything (T11)', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'Submit interest' }));

    expect(screen.getByRole('status')).toHaveTextContent(SUCCESS);
    expect(screen.queryAllByRole('textbox').every((el) => el.getAttribute('aria-invalid') === 'false')).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('clears a field error once the value becomes valid', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);
    await user.click(screen.getByRole('button', { name: 'Submit interest' }));
    const name = screen.getByLabelText('Full name');
    await user.type(name, 'Sample Person');

    expect(name).toHaveAttribute('aria-invalid', 'false');
    expect(screen.queryByText(MESSAGES.fullNameRequired)).not.toBeInTheDocument();
  });

  it('hides the success message again when a value is edited', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'Submit interest' }));
    await user.type(screen.getByLabelText('Full name'), 'x');

    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument();
  });

  it('trims the name after a valid submit', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);
    await fillValid(user);
    await user.type(screen.getByLabelText('Full name'), '   ');
    await user.click(screen.getByRole('button', { name: 'Submit interest' }));

    expect(screen.getByLabelText('Full name')).toHaveValue('Sample Person');
  });
});
