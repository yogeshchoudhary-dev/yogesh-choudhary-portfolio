# Yogesh Choudhary — Personal Developer Portfolio

Personal portfolio for **Yogesh Choudhary** (Full Stack Developer, Creative Technologist & Digital Entrepreneur, founder of **Arvexa – Digital Solutions Agency** in Rajasthan, India).

## Tech Stack

- **Framework:** React 18 + Vite 6 + React Router DOM
- **Styling:** Tailwind CSS v4 + modular CSS design tokens (`src/styles/tokens.css`, `src/styles/utilities.css`)
- **Animations:** GSAP (`ScrollTrigger`) + Framer Motion (`AnimatePresence` page transitions & interactive cards)
- **3D Visual:** Three.js (`src/components/three/HeroSculpture.jsx`, lazy-loaded with `IntersectionObserver` pause and `prefers-reduced-motion` fallback)
- **Icons:** Lucide React

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization Before Launch

1. **Contact & Social Links (`src/data/siteConfig.js`)**  
   Populate `contact.email`, `contact.whatsappNumber`, `contact.linkedinUrl`, `contact.githubUrl`, and `contact.instagramUrl` with your verified details.
2. **Project Links & Screenshots (`src/data/projects.js`)**  
   Add real `liveUrl`, `githubUrl`, and optional `screenshot` image paths (e.g. `/projects/dukaan-saathi.png` placed in `public/projects/`) for each project. Until added, cards gracefully route to the project architecture page instead of using placeholder links.
3. **Contact Form Endpoint (`.env`)**  
   Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` (e.g. Formspree or Web3Forms) and `VITE_SITE_URL`.

## Vercel Deployment

`vercel.json` is preconfigured with SPA route rewrites and immutable asset caching headers. Push to GitHub and import the repository into Vercel, or deploy directly with `vercel`.
