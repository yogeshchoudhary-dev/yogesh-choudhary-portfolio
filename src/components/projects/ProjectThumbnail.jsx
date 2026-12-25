export function ProjectThumbnail({ project, className = '' }) {
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#0a0a12] select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(167,139,250,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,139,250,0.09) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient radial tint */}
      <div
        className="absolute -top-12 -right-12 h-48 w-48 rounded-full opacity-35 blur-2xl transition-transform duration-700 group-hover:scale-125"
        style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
      />

      {/* Domain-tailored editorial UI wireframe */}
      <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        {/* Top browser chrome bar */}
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur-sm">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-[#8b5cf6]" />
          </div>
          <span className="font-mono-label text-[10px] tracking-[0.14em] uppercase text-white/55">
            {project.slug}
          </span>
        </div>

        {/* Center composition by theme */}
        {project.previewTheme === 'agency' && (
          <div className="my-auto grid grid-cols-12 gap-2.5 pt-3">
            <div className="col-span-8 rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <div className="h-2 w-12 rounded bg-[#8b5cf6]/70 mb-2" />
              <div className="h-3 w-4/5 rounded bg-white/80 mb-1.5" />
              <div className="h-3 w-2/3 rounded bg-white/45 mb-3" />
              <div className="inline-flex h-5 w-16 rounded-full bg-[#8b5cf6]/80" />
            </div>
            <div className="col-span-4 flex flex-col gap-2">
              <div className="flex-1 rounded-lg border border-[#8b5cf6]/30 bg-[#8b5cf6]/10" />
              <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03]" />
            </div>
          </div>
        )}

        {project.previewTheme === 'saas' && (
          <div className="my-auto flex gap-2.5 pt-3">
            <div className="w-12 rounded-lg border border-white/10 bg-white/[0.03] p-2 flex flex-col gap-2">
              <div className="h-2.5 w-full rounded bg-[#8b5cf6]/75" />
              <div className="h-2 w-full rounded bg-white/20" />
              <div className="h-2 w-full rounded bg-white/20" />
              <div className="h-2 w-full rounded bg-white/20" />
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <div className="grid grid-cols-3 gap-2">
                <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04]" />
                <div className="h-10 rounded-lg border border-[#8b5cf6]/35 bg-[#8b5cf6]/12" />
                <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04]" />
              </div>
              <div className="h-14 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 flex flex-col justify-between">
                <div className="h-1.5 w-3/4 rounded bg-white/35" />
                <div className="h-1.5 w-1/2 rounded bg-white/20" />
                <div className="h-1.5 w-2/3 rounded bg-[#8b5cf6]/60" />
              </div>
            </div>
          </div>
        )}

        {(project.previewTheme === 'ecommerce' || project.previewTheme === 'outlet') && (
          <div className="my-auto grid grid-cols-3 gap-2.5 pt-3">
            {[0, 1, 2].map((card) => (
              <div
                key={card}
                className={`rounded-lg border p-2 ${
                  card === 1
                    ? 'border-[#8b5cf6]/45 bg-[#8b5cf6]/10'
                    : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <div className="h-14 rounded bg-white/[0.06] mb-2" />
                <div className="h-1.5 w-4/5 rounded bg-white/55 mb-1" />
                <div className="h-1.5 w-1/2 rounded bg-[#8b5cf6]/75" />
              </div>
            ))}
          </div>
        )}

        {project.previewTheme === 'salon' && (
          <div className="my-auto flex items-center gap-3 pt-3">
            <div className="h-20 w-20 shrink-0 rounded-full border border-[#8b5cf6]/45 bg-gradient-to-br from-[#8b5cf6]/25 to-transparent flex items-center justify-center">
              <div className="h-10 w-10 rounded-full border border-white/25" />
            </div>
            <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <div className="h-2 w-16 rounded bg-[#8b5cf6]/75 mb-2" />
              <div className="h-2.5 w-4/5 rounded bg-white/75 mb-1.5" />
              <div className="h-2 w-3/5 rounded bg-white/30" />
            </div>
          </div>
        )}

        {project.previewTheme === 'corporate' && (
          <div className="my-auto flex flex-col gap-2.5 pt-3">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3 flex items-center justify-between">
              <div className="space-y-1.5 w-2/3">
                <div className="h-2.5 w-3/4 rounded bg-white/80" />
                <div className="h-2 w-1/2 rounded bg-white/35" />
              </div>
              <div className="h-8 w-8 rounded-md border border-[#8b5cf6]/45 bg-[#8b5cf6]/15" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="h-9 rounded-lg border border-white/10 bg-white/[0.03]" />
              <div className="h-9 rounded-lg border border-white/10 bg-white/[0.03]" />
            </div>
          </div>
        )}

        {/* Bottom signature bar */}
        <div className="flex items-center justify-between pt-2 text-[10px] font-mono-label uppercase tracking-[0.16em] text-white/50">
          <span>{project.index}</span>
          <span>{project.category}</span>
        </div>
      </div>
    </div>
  );
}
