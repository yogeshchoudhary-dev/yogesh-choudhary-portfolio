/**
 * Featured projects portfolio.
 * Add liveUrl, githubUrl, or screenshot path (/projects/...) when available.
 * Never fabricate URLs, client metrics, or unverified claims.
 */
export const projects = [
  {
    slug: 'arvexa',
    index: '01',
    title: 'Arvexa – Digital Agency Website',
    category: 'Digital Agency',
    shortDescription:
      'Flagship brand and service platform for Arvexa – Digital Solutions Agency, designed to showcase digital strategy, engineering capability, and client onboarding.',
    fullDescription:
      'Arvexa represents my digital agency initiative focused on helping businesses establish a sharp, modern web presence. The website is architected around clear service positioning, high-contrast dark editorial typography, and an intuitive inquiry journey that guides founders from concept to execution.',
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Framer Motion'],
    architectureHighlights: [
      'Modular landing architecture built for service clarity and conversion flow',
      'Custom dark-first design system with responsive layout grids',
      'Structured inquiry intake capturing project scope and timeline',
    ],
    role: 'Founder, UI/UX Designer & Full Stack Developer',
    previewTheme: 'agency',
    screenshot: null,
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    slug: 'dukaan-saathi',
    index: '02',
    title: 'Dukaan Saathi – Smart Shop Management Application',
    category: 'Web Application',
    shortDescription:
      'A practical shop management web application built to help local retail businesses organize inventory, customer records, and daily store operations cleanly.',
    fullDescription:
      'Dukaan Saathi was conceived to simplify everyday store administration for shop owners moving away from scattered manual registers. Focused on speed, clarity, and mobile usability, it brings product tracking, billing workflows, and structured data persistence into one cohesive interface.',
    technologies: ['React.js', 'Python', 'Django', 'REST APIs', 'MySQL'],
    architectureHighlights: [
      'Structured relational schema for products, stock updates, and store records',
      'Clean operational dashboard prioritizing fast daily entry on desktop and mobile',
      'REST API separation between Django backend services and React client views',
    ],
    role: 'Product Architect & Full Stack Developer',
    previewTheme: 'saas',
    screenshot: null,
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    slug: 'nh54-factory-outlet',
    index: '03',
    title: 'NH54 Factory Outlet – Business Website',
    category: 'Business Website',
    shortDescription:
      'Modern commercial web presence for NH54 Factory Outlet highlighting product categories, outlet identity, and direct customer discovery.',
    fullDescription:
      'Designed and built for NH54 Factory Outlet to give walk-in and regional shoppers an accessible online storefront overview. The experience pairs structured category browsing with clear store location context and fast-loading mobile pages.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    architectureHighlights: [
      'Mobile-first catalog layout tuned for quick browsing on cellular connections',
      'Clear business identity, category highlights, and direct customer contact actions',
      'Semantic HTML structure supporting local business discoverability',
    ],
    role: 'UI Designer & Frontend Developer',
    previewTheme: 'outlet',
    screenshot: null,
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    slug: 'rj31-collection',
    index: '04',
    title: 'RJ31 Collection – E-commerce Project',
    category: 'E-commerce',
    shortDescription:
      'End-to-end e-commerce platform for RJ31 Collection featuring curated product discovery, category filtering, cart flow, and order management.',
    fullDescription:
      'RJ31 Collection is an online retail project tailored for fashion and lifestyle commerce. Built with attention to product presentation, smooth cart interactions, and structured backend data handling so browsing and checkout feel effortless across devices.',
    technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB', 'REST APIs'],
    architectureHighlights: [
      'Interactive product grid with category filtering and responsive detail views',
      'Persistent cart state and structured checkout inquiry/order pipeline',
      'Flexible product document modeling backed by MongoDB and REST endpoints',
    ],
    role: 'Full Stack Developer',
    previewTheme: 'ecommerce',
    screenshot: null,
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    slug: 'rajesh-hair-salon',
    index: '05',
    title: 'Rajesh Hair Salon – Salon Website',
    category: 'Local Business',
    shortDescription:
      'Refined service website for Rajesh Hair Salon presenting grooming services, style showcase, and straightforward appointment inquiries.',
    fullDescription:
      'Created for Rajesh Hair Salon to elevate a local grooming brand with a clean, trustworthy online presence. Visitors can review grooming packages, explore service details, and reach out directly to book appointments without friction.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    architectureHighlights: [
      'Clean service menu presentation with clear hierarchy and readable pricing structure',
      'Fast, lightweight frontend designed for instant mobile access',
      'Direct booking and inquiry pathways integrated seamlessly into every section',
    ],
    role: 'Web Designer & Developer',
    previewTheme: 'salon',
    screenshot: null,
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    slug: 'zm-group',
    index: '06',
    title: 'ZM Group – Business Website',
    category: 'Corporate Web',
    shortDescription:
      'Corporate business website for ZM Group delivering an authoritative digital profile, service overview, and partner inquiry experience.',
    fullDescription:
      'Built for ZM Group to present its business verticals and organizational identity with clarity and professionalism. Structured around calm editorial spacing, clear company positioning, and accessible navigation across desktop and mobile viewports.',
    technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'JavaScript'],
    architectureHighlights: [
      'Clean corporate information architecture highlighting business divisions and values',
      'Responsive component system engineered for clarity across all screen sizes',
      'SEO-friendly page structure and semantic metadata',
    ],
    role: 'Frontend & Full Stack Developer',
    previewTheme: 'corporate',
    screenshot: null,
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
];

export const projectCategories = ['All', ...new Set(projects.map((p) => p.category))];
