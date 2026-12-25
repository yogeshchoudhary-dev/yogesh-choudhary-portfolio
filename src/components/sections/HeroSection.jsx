import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';

const HeroSculpture = lazy(() => import('../three/HeroSculpture'));

export function HeroSection() {
  const scrollToWork = () => {
    const el = document.getElementById('featured-projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden editorial-grid-bg">
      {/* Subtle top violet aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full opacity-20 blur-[110px]"
        style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            {/* Status Badge + Location */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-bright)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-bright)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]" />
                </span>
                {siteConfig.availabilityBadge}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-bright)]" />
                {siteConfig.location}
              </span>
            </motion.div>

            {/* Animated developer intro line */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono-label text-xs sm:text-sm uppercase tracking-[0.18em] text-[var(--text-secondary)]"
            >
              {siteConfig.title}
            </motion.p>

            {/* Main Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.035em] leading-[1.02] text-[var(--text-primary)]"
            >
              Building Digital{' '}
              <span className="accent-gradient-text">Experiences</span> That Matter.
            </motion.h1>

            {/* Supporting text */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-xl"
            >
              I&apos;m <strong className="font-semibold text-[var(--text-primary)]">Yogesh Choudhary</strong>, a
              Full Stack Developer passionate about building modern websites, intelligent
              applications, and meaningful digital products.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={scrollToWork}
                data-cursor="Explore"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition-all duration-200 hover:bg-[var(--accent-deep)] hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <Link
                to="/contact"
                data-cursor="Talk"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--border-accent)] hover:bg-[var(--accent-soft)] hover:-translate-y-0.5"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--accent-bright)]" />
              </Link>
            </motion.div>

            {/* Studio signature strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="pt-4 mt-2 border-t border-[var(--border-subtle)] w-full max-w-xl flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-bright)]" />
                <span>{siteConfig.agency}</span>
              </div>
              <span className="font-mono-label tracking-[0.08em]">
                &ldquo;{siteConfig.tagline}&rdquo;
              </span>
            </motion.div>
          </div>

          {/* 3D Interactive Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Interactive Architecture
                </span>
                <span className="font-mono-label text-[11px] text-[var(--accent-bright)]">
                  WebGL / 3D
                </span>
              </div>

              <div className="h-[290px] sm:h-[360px] w-full">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center font-mono-label text-xs text-[var(--text-muted)]">
                      Initializing 3D canvas...
                    </div>
                  }
                >
                  <HeroSculpture />
                </Suspense>
              </div>

              <div className="mt-2 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>React &bull; Python &bull; Django &bull; Next.js</span>
                <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                  Move cursor to orbit
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 lg:mt-16 flex justify-center">
          <button
            type="button"
            onClick={scrollToWork}
            aria-label="Scroll down to portfolio content"
            className="group flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <span className="font-mono-label text-[10px] uppercase tracking-[0.24em]">
              Scroll to explore
            </span>
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[var(--border-strong)] p-1">
              <span className="h-2 w-1 rounded-full bg-[var(--accent-bright)] animate-bounce" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
