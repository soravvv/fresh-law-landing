/**
 * All copy for the landing page lives here so components stay presentational
 * and the wording can be reviewed against CONTENT_AND_DESIGN.txt in one place.
 */
const assetBase = import.meta.env.BASE_URL;

export const BRAND = {
  name: 'Fresh Law Firm India',
  logo: {
    src: `${assetBase}assets/logo.svg`,
    alt: 'Fresh Law Firm India',
    width: 210,
    height: 48,
  },
};

export const SECTION_IDS = {
  home: 'home',
  services: 'services',
  registration: 'registration',
};

export const NAV_LINKS = [
  { label: 'Home', href: `#${SECTION_IDS.home}` },
  { label: 'Services', href: `#${SECTION_IDS.services}` },
  { label: 'Registration', href: `#${SECTION_IDS.registration}` },
];

export const HERO = {
  eyebrow: 'LEGAL SERVICES',
  title: 'Clarity for your next legal step.',
  body: 'Explore our service areas and register your interest in a consultation.',
  cta: { label: 'Register interest', href: `#${SECTION_IDS.registration}` },
  image: {
    src: `${assetBase}assets/legal_illustration.svg`,
    alt: 'Documents and balanced scales illustration',
    width: 540,
    height: 330,
  },
};

export const SERVICES = {
  heading: 'How we can help',
  items: [
    {
      id: 'business-documentation',
      title: 'Business documentation',
      description: 'Understand agreements and document requirements.',
    },
    {
      id: 'contract-review',
      title: 'Contract review',
      description: 'Prepare questions for a focused contract discussion.',
    },
    {
      id: 'legal-consultation',
      title: 'Legal consultation',
      description: 'Identify the next step for your legal inquiry.',
    },
  ],
};

export const SERVICE_AREAS = SERVICES.items.map((item) => item.title);

export const CONTACT_METHODS = ['Email', 'Phone discussion'];

export const REGISTRATION = {
  heading: 'Register your interest',
  helper: 'All fields are required.',
  submitLabel: 'Submit interest',
  successMessage: 'Your interest form has passed validation. No information has been sent.',
  placeholders: {
    fullName: 'Enter full name',
    email: 'Enter email address',
    select: 'Select an option',
  },
  labels: {
    fullName: 'Full name',
    email: 'Email address',
    serviceArea: 'Service area',
    contactMethod: 'Preferred contact method',
    consent: 'I consent to this interest form.',
  },
};

export const FOOTER = {
  name: 'Fresh Law Firm India',
  note: 'General information • No legal advice',
};
