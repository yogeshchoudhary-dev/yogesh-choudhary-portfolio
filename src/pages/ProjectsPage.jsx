import { PageTransition } from '../components/layout/PageTransition';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ProjectsPage() {
  useDocumentMeta({
    title: 'Projects — Yogesh Choudhary | Arvexa Digital Solutions',
    description:
      'Explore featured projects by Yogesh Choudhary including Arvexa, Dukaan Saathi, NH54 Factory Outlet, RJ31 Collection, Rajesh Hair Salon, and ZM Group.',
    path: '/projects',
  });

  return (
    <PageTransition>
      <div className="pt-20">
        <ProjectsSection showAllLink={false} />
        <ContactSection />
      </div>
    </PageTransition>
  );
}
