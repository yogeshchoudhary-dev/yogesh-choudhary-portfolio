import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { navigationLinks, siteConfig } from '../../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] font-display text-sm font-bold text-[var(--text-primary)]">
                YC
              </span>
              <div>
                <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {siteConfig.name}
                </p>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent-bright)]">
                  {siteConfig.agency}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-md">
              {siteConfig.tagline} Building modern web applications, scalable backends, and
              thoughtful digital products from {siteConfig.location}.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-bright)]" />
              <span>{siteConfig.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] mb-4">
              Navigation
            </p>
            <ul className="flex flex-col gap-2.5">
              {navigationLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct CTA */}
          <div className="md:col-span-4 flex flex-col items-start gap-4">
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Start a Project
            </p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Looking for a Full Stack Developer or digital partner via Arvexa? Let&apos;s turn your
              concept into a production-ready experience.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>
            &copy; {year} {siteConfig.name} &bull; {siteConfig.agency}
          </p>
          <p className="font-mono-label">
            Built with React, Tailwind CSS, GSAP, Framer Motion &amp; Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}
