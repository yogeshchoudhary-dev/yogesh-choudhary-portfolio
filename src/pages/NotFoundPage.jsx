import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found — Yogesh Choudhary',
    description: 'The requested page could not be found.',
    path: '/404',
  });

  return (
    <PageTransition>
      <section className="min-h-[75vh] flex flex-col items-center justify-center px-4 pt-28 text-center gap-5">
        <span className="font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--accent-bright)]">
          Error 404
        </span>
        <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="text-base text-[var(--text-secondary)] max-w-md">
          The page you are looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-deep)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
      </section>
    </PageTransition>
  );
}
