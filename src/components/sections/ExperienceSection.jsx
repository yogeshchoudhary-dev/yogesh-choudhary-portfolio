import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { journeyMilestones } from '../../data/services';

export function ExperienceSection() {
  return (
    <section
      id="journey"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              index="06"
              eyebrow="Journey & Milestones"
              title="Built through hands-on engineering and entrepreneurship."
              subtitle="A practical timeline shaped by real client work, full-stack product builds, continuous learning, and founding Arvexa."
            />
          </div>

          <div className="lg:col-span-7 relative">
            {/* Vertical timeline spine */}
            <div
              aria-hidden="true"
              className="absolute left-4 top-2 bottom-2 w-px bg-[var(--border-strong)]"
            />

            <div className="space-y-8">
              {journeyMilestones.map((item, idx) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative pl-12"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-[11px] top-6 h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-secondary)]"
                  />
                  <div className="surface-card rounded-2xl p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--accent-bright)]">
                        {item.period}
                      </span>
                      <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                        {item.label}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-label text-[11px] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
