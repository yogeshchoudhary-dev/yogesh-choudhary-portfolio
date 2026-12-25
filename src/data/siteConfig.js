/**
 * Central brand & contact configuration for Yogesh Choudhary.
 * External links remain null until verified URLs/handles are supplied.
 */
export const siteConfig = {
  name: 'Yogesh Choudhary',
  shortName: 'YC',
  title: 'Full Stack Developer | Creative Technologist | Digital Entrepreneur',
  brandIdentity:
    'A young developer building modern digital experiences, scalable web applications, and innovative technology products.',
  location: 'Rajasthan, India',
  agency: 'Arvexa – Digital Solutions Agency',
  agencyShort: 'Arvexa',
  tagline: 'Turning Ideas Into Powerful Digital Experiences.',
  availabilityBadge: 'Available for freelance projects',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://yogeshchoudhary.dev',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  contact: {
    // Replace with verified contact details before production launch
    email: '',
    whatsappNumber: '', // Format: international digits without '+' e.g. '91XXXXXXXXXX'
    whatsappPrefill:
      "Hi Yogesh, I visited your portfolio and would like to discuss a project.",
    linkedinUrl: '',
    githubUrl: '',
    instagramUrl: '',
  },
  seo: {
    defaultTitle: 'Yogesh Choudhary — Full Stack Developer | Creative Technologist',
    defaultDescription:
      'Yogesh Choudhary is a Full Stack Developer and founder of Arvexa in Rajasthan, India, crafting modern websites, React & Python web applications, and digital products.',
  },
};

export const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];
