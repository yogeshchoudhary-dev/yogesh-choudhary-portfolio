import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { ProjectThumbnail } from '../components/projects/ProjectThumbnail';
import { projects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useDocumentMeta({
    title: project
      ? `${project.title} — Yogesh Choudhary`
      : 'Project Not Found — Yogesh Choudhary',
    description: project ? project.shortDescription : 'Requested project case study was not found.',
    path: project ? `/projects/${project.slug}` : '/projects',
  });

  if (!project) {
    return (
      <PageTransition>
        <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 pt-28 text-center gap-5">
          <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
            404 / Project
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--text-primary)]">
            Project not found
          </h1>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <article className="pt-32 pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Breadcrumb */}
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Projects</span>
          </Link>

          {/* Header */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-label text-xs uppercase tracking-[0.16em] px-3 py-1 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                {project.category}
              </span>
              <span className="font-mono-label text-xs text-[var(--text-muted)]">
                {project.role}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
              {project.title}
            </h1>

            <p className="text-lg leading-relaxed text-[var(--text-secondary)] max-w-3xl">
              {project.fullDescription}
            </p>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-deep)] transition-colors"
                >
                  <span>Visit Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-muted)]">
                  Live Demo link not yet published in config
                </span>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-muted)]">
                  <Github className="h-4 w-4" />
                  <span>Repository private or pending link</span>
                </span>
              )}
            </div>
          </header>

          {/* Visual Showcase */}
          <div className="group surface-card rounded-3xl overflow-hidden aspect-[16/9]">
            <ProjectThumbnail project={project} />
          </div>

          {/* Architecture & Tech Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Architecture &amp; Key Highlights
              </h2>
              <ul className="space-y-3">
                {project.architectureHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-bright)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 surface-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-label text-xs px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to={`/contact?service=${encodeURIComponent('Full Stack Development')}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-deep)] transition-colors"
              >
                <span>Build Something Similar</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </PageTransition>
  );
}
