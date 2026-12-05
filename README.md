# Fresh Law Firm India – responsive landing page

A responsive single-page React site for Fresh Law Firm India. It has a header with an accessible mobile menu, a hero, a services section, an interest registration form that is checked in the browser, and a footer.

- **Live site:** https://fresh-law-landing.vercel.app/
- **Repository:** https://github.com/soravvv/fresh-law-landing

The registration form only checks what is typed. **Nothing is sent, stored or collected**: no backend, no network request, no analytics. Use sample values only.

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 18.3.1 (functional components, hooks) |
| Build | Vite 6.4.6 + `@vitejs/plugin-react` 4.3.4 |
| Styling | CSS Modules plus one global `tokens.css` (design tokens and reset). No inline styles. |
| Linting | ESLint 8.57 with `eslint-config-airbnb` 19 (React, JSX, a11y, hooks) |
| Tests | Vitest 5, Testing Library and jsdom |
| Runtime dependencies | `react`, `react-dom`, `prop-types`. There is no form library. |

## Setup

You need Node.js 20.19 or newer. Node 22 LTS is recommended; Node 24.12 was used to build.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server with fast refresh |
| `npm run build` | Builds for production into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint with the Airbnb rules; any warning fails it |
| `npm test` | Runs the Vitest suite once |
| `npm run check` | Runs lint, then tests, then build (use before pushing) |

**Deploy on Vercel or Netlify:** the build command is `npm run build` and the output folder is `dist`. No environment variables are needed.

## Project structure

```
index.html                      meta description, favicon, hero image preload
public/assets/                  logo.svg, legal_illustration.svg (supplied), favicon.svg (logo mark)
src/
  main.jsx                      React root (StrictMode) + global tokens
  App.jsx / App.module.css      page shell: skip link, Header, <main>, Footer
  content/siteContent.js        all copy, links, alt text and option lists in one place
  features/registration/
    validation.js               pure validation rules + messages
    useInterestForm.js          controlled form state hook (values, errors, status, focus)
  components/
    Header/                     logo, nav, mobile Menu toggle
    Hero/                       eyebrow, h1, intro, CTA, illustration
    Services/                   section + ServiceCard
    RegistrationForm/           section + TextField, SelectField, ConsentField
    Footer/
  styles/
    tokens.css                  colours, type scale, spacing variables, reset, focus ring
    shared.module.css           container, section heading, button, visually-hidden
  test/setup.js                 jest-dom matchers + cleanup
docs/TEST_CASES.csv             completed test sheet (T01–T15)
```

### Components

| Component | Responsibility |
| --- | --- |
| `Header` | Wraps the logo (alt "Fresh Law Firm India") in a link to `#home`, then a `<nav aria-label="Main">` with Home, Services and Registration. Below 768px a **Menu** button toggles the nav. It updates `aria-expanded` and points to the nav through `aria-controls`. Choosing a link closes it, and **Escape** closes it and returns focus to the button. |
| `Hero` | `<section id="home">` with the eyebrow, the only `<h1>`, the intro text, the "Register interest" CTA (links to `#registration`) and the illustration. Its alt text is "Documents and balanced scales illustration", and it has a width and height so the layout doesn't jump. |
| `Services` / `ServiceCard` | `<section id="services">` holds a list of three `<article>` cards, each with an `<h3>`. |
| `RegistrationForm` | `<section id="registration">` with the form. It uses `useInterestForm` and shows an inline error per field plus a `role="status"` confirmation. |
| `TextField`, `SelectField`, `ConsentField` | Each is a labelled control (the label wraps the control and uses `htmlFor`). It sets `aria-required` and `aria-invalid`, and links its error through `aria-describedby`. |
| `Footer` | `<footer>` with the firm name and "General information • No legal advice". |

## Form behaviour

| Field | Rule | Error message |
| --- | --- | --- |
| Full name | Trimmed, 2–80 characters | "Enter your full name." / "Full name must be 2–80 characters." |
| Email address | Basic syntax `name@domain.tld`, no spaces | "Enter your email address." / "Enter an email address in the format name@example.com." |
| Service area | One of: Business documentation, Contract review, Legal consultation | "Select a service area." |
| Preferred contact method | One of: Email, Phone discussion | "Select a preferred contact method." |
| Consent | The checkbox must be ticked | "Tick the box to consent to this interest form." |

- **On submit:** every field is checked. Each invalid field gets `aria-invalid="true"` and its own message, and **focus moves to the first invalid field** once the errors have rendered. Everything typed is kept.
- **While editing:** a field's error clears as soon as its value becomes valid. Editing after a success hides the success message.
- **Valid submit:** the text fields are trimmed and the status reads "Your interest form has passed validation. No information has been sent."
- **No browser validation:** `noValidate` turns off the browser's own popups so one consistent, accessible message pattern is used.
- **No autofill:** `autoComplete="off"` stops the browser from filling in real personal details, because the brief asks for sample values only.

## Responsive layout

The layout is built mobile-first. The content is at most 1160px wide, with 20px side padding on mobile and 48px from 768px up.

| Width | Layout |
| --- | --- |
| < 768px | Menu button, stacked hero (illustration under the CTA), 1 card column, 1 form column, 36px H1 |
| 768–1023px | Inline nav, two-column hero, 3 cards, 2 form columns, 48px H1 |
| ≥ 1024px | Desktop: 510px illustration column, same grid as the 1440 reference (content at x = 140 on a 1440 screen) |

Card titles wrap rather than clip at tablet widths. No widths in between, from 320px to 1440px, scroll sideways.

## Accessibility

- **Semantic HTML5:** the page uses `header`, `nav`, `main`, `section` (each labelled by its heading), `article` and `footer`. There is one `h1`.
- **Skip link and focus:** a "Skip to main content" link comes first, and every control has a visible 3px navy focus ring.
- **Contrast:**
  - Body text, muted text and the teal button all pass WCAG AA.
  - Form controls have a 1px `#7A8B96` border. The references draw borderless white inputs on cream, which would fail the 3:1 rule for non-text elements.
  - The error red `#B42318` gives 5.9:1 on cream.
- **Reduced motion:** smooth scrolling is turned off when the user's system asks for reduced motion.
- **Sticky header:** `scroll-padding-top` stops it from covering section headings after an anchor jump.

## Deviations from the references

- **Input borders:** form controls have a visible border for contrast, as explained above.
- **Nav position:** the desktop nav lines up with the right edge of the content. The references place it about 145px in from the edge.
- **Select arrows:** the dropdowns show a small chevron, so they look different from the text inputs.

## Testing

### Automated (`npm test`)

38 tests in 4 files, all passing:

- `validation.test.js`: name length limits (1, 2, 80 and 81 characters, trimmed), valid and invalid emails, the option lists and consent.
- `RegistrationForm.test.jsx`:
  - Error cases: empty form, invalid email, short name and missing consent. Each checks the accessible description and focus.
  - Valid submit: no `fetch` call.
  - Edits: errors clear, the success message resets and values are trimmed.
- `Header.test.jsx`: the menu toggles with Enter and Space, updates `aria-expanded`, closes on a link or Escape and returns focus.
- `App.test.jsx`: landmarks, a single h1, every anchor has a target, image alt text and the skip link.

### Live site, real browsers

T01–T12 and T14 were scripted with `puppeteer-core` against **https://fresh-law-landing.vercel.app/** in:

- **Google Chrome 158.0.8127.108** (macOS, over CDP)
- **Firefox Developer Edition 162.0b3** (macOS, over WebDriver BiDi)

| Check | Chrome 158 | Firefox 162 |
| --- | --- | --- |
| No horizontal overflow at 375 / 768 / 1024 / 1440px | Pass | Pass |
| Mobile menu with the keyboard only (Tab, Enter, Escape, link) | Pass | Pass |
| Nav and CTA anchors | Pass | Pass |
| Empty, invalid-email, invalid-name and missing-consent errors | Pass | Pass |
| Valid sample form: local confirmation, 0 network requests | Pass | Pass |
| Logo and illustration load with alt text | Pass | Pass |
| Console errors or warnings, failed requests | 0 | 0 |

`npm run check` passes: lint has 0 problems, all 38 tests pass and the build succeeds. The production JS is 50.6 kB gzipped and the CSS 2.5 kB.

The full results with evidence file names are in [`docs/TEST_CASES.csv`](docs/TEST_CASES.csv).

**Not tested:** Safari/WebKit and real screen readers (VoiceOver, NVDA). The ARIA wiring is covered by the automated accessible-name and description checks.

## Dependencies and security

- **Vite:** the starter's `vite@6.4.1` was raised to **6.4.6**, the patch release that fixes the dev-server advisories (path traversal and file read).
- **Vitest:** version 5.1 is used because 3.x pulls in a vulnerable `tinypool`.
- **Runtime:** `npm audit --omit=dev` reports **0 vulnerabilities**.
- **Remaining dev-only findings:** 7 moderate ones come from ESLint 8's `file-entry-cache`/`glob` chain. `eslint-config-airbnb` 19 requires ESLint 8, and none of this ships to the browser.
- **Not in the repo:** `node_modules`, `dist`, `.env` and `.vercel`. The project has no secrets.
