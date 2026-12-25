import { PageTransition } from '../components/layout/PageTransition';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { TechStackSection } from '../components/sections/TechStackSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { ContactSection } from '../components/sections/ContactSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function HomePage() {
  useDocumentMeta({
    title: 'Yogesh Choudhary — Full Stack Developer | Creative Technologist',
    description:
      'Yogesh Choudhary is a Full Stack Developer and founder of Arvexa in Rajasthan, India, building modern websites, React & Python web applications, and digital products.',
    path: '/',
  });

  return (
    <PageTransition>
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection showAllLink />
      <ServicesSection />
      <ProcessSection />
      <ExperienceSection />
      <ContactSection />
    </PageTransition>
  );
}
