import { PageTransition } from '../components/layout/PageTransition';
import { ContactSection } from '../components/sections/ContactSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ContactPage() {
  useDocumentMeta({
    title: 'Contact Yogesh Choudhary — Start a Project',
    description:
      'Have an idea? Contact Yogesh Choudhary (Arvexa) in Rajasthan, India to discuss website development, full stack apps, or digital solutions.',
    path: '/contact',
  });

  return (
    <PageTransition>
      <div className="pt-20">
        <ContactSection />
      </div>
    </PageTransition>
  );
}
