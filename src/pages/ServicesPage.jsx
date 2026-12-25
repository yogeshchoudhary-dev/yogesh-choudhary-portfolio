import { PageTransition } from '../components/layout/PageTransition';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ContactSection } from '../components/sections/ContactSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ServicesPage() {
  useDocumentMeta({
    title: 'Services & Process — Yogesh Choudhary | Arvexa',
    description:
      'Full Stack Development, Website Development, E-commerce, Web Applications, UI/UX Design, Maintenance, and Digital Solutions by Yogesh Choudhary.',
    path: '/services',
  });

  return (
    <PageTransition>
      <div className="pt-20">
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </div>
    </PageTransition>
  );
}
