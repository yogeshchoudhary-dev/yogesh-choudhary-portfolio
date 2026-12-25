import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrainCircuit, Briefcase, Code2, Compass, Lightbulb } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { aboutPillars } from '../../data/services';
import { siteConfig } from '../../data/siteConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const pillarIcons = [BrainCircuit, Lightbulb, Code2, Briefcase, Compass];

export function AboutSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Storytelling Narrative */}
          <div className="lg:col-span-6 flex flex-col gap-6 about-reveal">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title="Engineering thoughtful products where design meets business clarity."
            />

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] pt-2">
              <p>
                Based in <strong className="text-[var(--text-primary)] font-medium">{siteConfig.location}</strong>,
                I started building for the web out of curiosity about how ideas turn into real,
                usable software. Over time, that curiosity grew into full-stack product engineering
                across modern interfaces, server logic, and structured databases.
              </p>
              <p>
                My approach to problem solving begins before a single line of code is written:
                understand the user, simplify the operational friction, and choose technology that
                stays fast and maintainable as a business grows.
              </p>
              <p>
                Through <strong className="text-[var(--text-primary)] font-medium">{siteConfig.agency}</strong>,
                I collaborate with local enterprises, retail brands, and ambitious founders to build
                purposeful websites, e-commerce experiences, and custom web applications like{' '}
                <strong className="text-[var(--text-primary)] font-medium">Dukaan Saathi</strong>.
              </p>
            </div>

            <div className="mt-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent-bright)]">
                  Studio Philosophy
                </p>
                <p className="font-display text-lg font-semibold text-[var(--text-primary)] mt-1">
                  &ldquo;{siteConfig.tagline}&rdquo;
                </p>
              </div>
              <span className="font-mono-label text-xs px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] shrink-0">
                {siteConfig.agencyShort}
              </span>
            </div>
          </div>

          {/* 5 Core Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutPillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              const isLastOdd = idx === aboutPillars.length - 1;
              return (
                <div
                  key={pillar.title}
                  className={`about-reveal surface-card rounded-2xl p-6 flex flex-col gap-3 ${
                    isLastOdd ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono-label text-xs text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
