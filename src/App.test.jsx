import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App page structure', () => {
  it('uses semantic landmarks: header, nav, main, sections, footer', () => {
    const { container } = render(<App />);
    expect(container.querySelector('header')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(container.querySelectorAll('main > section')).toHaveLength(3);
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Fresh Law Firm India');
    expect(screen.getByRole('contentinfo')).toHaveTextContent('General information • No legal advice');
  });

  it('has exactly one h1 with the hero title', () => {
    render(<App />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Clarity for your next legal step.');
  });

  it('gives every nav anchor and the CTA a matching section id (T06)', () => {
    const { container } = render(<App />);
    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
      .map((a) => a.getAttribute('href'));
    expect(anchors).toEqual(expect.arrayContaining(['#home', '#services', '#registration']));
    anchors.forEach((href) => {
      expect(container.querySelector(href)).not.toBeNull();
    });
    expect(screen.getByRole('link', { name: 'Register interest' })).toHaveAttribute('href', '#registration');
  });

  it('shows the hero illustration with descriptive alt text (T12)', () => {
    render(<App />);
    const img = screen.getByRole('img', { name: 'Documents and balanced scales illustration' });
    expect(img).toHaveAttribute('src', '/assets/legal_illustration.svg');
    expect(img).toHaveAttribute('width', '540');
    expect(img).toHaveAttribute('height', '330');
  });

  it('renders the three service cards in order', () => {
    render(<App />);
    const services = screen.getByRole('region', { name: 'How we can help' });
    const titles = within(services).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(['Business documentation', 'Contract review', 'Legal consultation']);
  });

  it('offers a skip link to the main content', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content');
  });
});
