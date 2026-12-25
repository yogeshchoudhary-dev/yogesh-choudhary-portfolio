import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProjectThumbnail } from './ProjectThumbnail';

export function ProjectCard({ project, index = 0 }) {
  const detailPath = `/projects/${project.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.28), ease: [0.16, 1, 0.3, 1] }}
      className="group surface-card rounded-2xl overflow-hidden flex flex-col justify-between"
    >
      {/* Thumbnail */}
      <div>
        <Link
          to={detailPath}
          data-cursor="Explore"
          className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)]"
        >
          <ProjectThumbnail project={project} />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#06060a]/80 text-[#f4f4f8] border border-white/15 backdrop-blur-md">
              {project.category}
            </span>
          </div>
        </Link>

        {/* Body */}
        <div className="p-6 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <Link to={detailPath} className="group/title">
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)] group-hover/title:text-[var(--accent-bright)] transition-colors">
                {project.title}
              </h3>
            </Link>
            <span className="font-mono-label text-xs text-[var(--text-muted)] shrink-0 pt-1">
              {project.index}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>

          {/* Technologies */}
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="font-mono-label text-[11px] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 pb-6 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-deep)] transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <Link
              to={detailPath}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-soft)] border border-[var(--border-accent)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
              title="Live deployment URL not yet linked — view architecture overview"
            >
              <span>Live Demo</span>
              <Layers className="h-3.5 w-3.5" />
            </Link>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <Link
              to={detailPath}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              title="Repository link private or pending — view project breakdown"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </Link>
          )}
        </div>

        <Link
          to={detailPath}
          aria-label={`View details for ${project.title}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-bright)] transition-colors"
        >
          <span>Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
