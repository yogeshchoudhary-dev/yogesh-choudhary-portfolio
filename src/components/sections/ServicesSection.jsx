import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { services } from '../../data/services';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <SectionHeading
            index="04"
            eyebrow="Capabilities"
            title="Services built for modern brands and growing businesses."
            subtitle="From clean marketing websites to full-stack applications and ongoing support through Arvexa."
          />

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-deep)] transition-colors self-start lg:self-end"
          >
            <span>Discuss Your Scope</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, idx) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className={`surface-card rounded-2xl p-6 flex flex-col justify-between gap-6 ${
                idx === services.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                    {service.index}
                  </span>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    aria-label={`Inquire about ${service.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-accent)] hover:text-[var(--accent-bright)] transition-colors"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-3xl">
                  {service.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-x-4 gap-y-2 pt-4 border-t border-[var(--border-subtle)]">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-bright)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
