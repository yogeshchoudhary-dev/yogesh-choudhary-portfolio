import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { techCategories } from '../../data/techStack';

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleCategories =
    activeTab === 'all'
      ? techCategories
      : techCategories.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="tech-stack"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <SectionHeading
            index="02"
            eyebrow="Technology Ecosystem"
            title="Focused tools I use to architect and ship products."
            subtitle="Every technology listed here is part of my active full-stack engineering workflow—from responsive UI systems to relational and cloud backends."
          />

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technology stack by layer"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                activeTab === 'all'
                  ? 'bg-[var(--accent-primary)] text-white shadow-md'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              All Stack
            </button>
            {techCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeTab === cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  activeTab === cat.id
                    ? 'bg-[var(--accent-primary)] text-white shadow-md'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {visibleCategories.map((category) => (
            <div key={category.id} className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-3">
                  <span className="font-mono-label text-xs text-[var(--accent-bright)]">
                    {category.index}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                </div>
                <p className="text-sm text-[var(--text-muted)]">{category.summary}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    whileHover={{ y: -4 }}
                    className="group surface-card rounded-2xl p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-bright)] transition-colors">
                          {tech.name}
                        </h4>
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--accent-bright)] mt-0.5">
                          {tech.role}
                        </p>
                      </div>
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)] group-hover:bg-[var(--accent-primary)] transition-colors mt-1.5" />
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {tech.note}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
