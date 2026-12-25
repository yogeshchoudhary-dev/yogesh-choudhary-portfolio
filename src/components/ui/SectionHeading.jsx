export function SectionHeading({ index, eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-4 max-w-3xl ${alignment}`}>
      <div className="inline-flex items-center gap-3">
        {index && (
          <span className="font-mono-label text-xs tracking-[0.2em] uppercase px-2.5 py-1 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
            {index}
          </span>
        )}
        {eyebrow && (
          <span className="font-mono-label text-xs tracking-[0.18em] uppercase text-[var(--text-muted)]">
            {eyebrow}
          </span>
        )}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
