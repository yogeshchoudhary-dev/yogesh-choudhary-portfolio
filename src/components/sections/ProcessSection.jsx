import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../ui/SectionHeading';
import { processSteps } from '../../data/services';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.process-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <SectionHeading
            index="05"
            eyebrow="Workflow"
            title="A disciplined six-step process from raw idea to launch."
            subtitle="Structured execution ensures clarity at every milestone, predictable timelines, and reliable code in production."
          />
        </div>

        {/* Animated progress track */}
        <div className="hidden lg:block relative h-px w-full bg-[var(--border-subtle)] mb-10 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-deep)] via-[var(--accent-primary)] to-[var(--accent-bright)]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="process-card surface-card rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-extrabold tracking-tight text-[var(--accent-bright)]">
                  {item.step}
                </span>
                <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
