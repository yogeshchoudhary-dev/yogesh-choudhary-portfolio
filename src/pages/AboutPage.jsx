import { PageTransition } from '../components/layout/PageTransition';
import { AboutSection } from '../components/sections/AboutSection';
import { TechStackSection } from '../components/sections/TechStackSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function AboutPage() {
  useDocumentMeta({
    title: 'About Yogesh Choudhary — Full Stack Developer Rajasthan, India',
    description:
      'Learn about Yogesh Choudhary, founder of Arvexa – Digital Solutions Agency, his problem-solving mindset, technology stack, and entrepreneurial journey.',
    path: '/about',
  });

  return (
    <PageTransition>
      <div className="pt-20">
        <AboutSection />
        <TechStackSection />
        <ExperienceSection />
      </div>
    </PageTransition>
  );
}
