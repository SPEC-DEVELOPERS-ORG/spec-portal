export default function ProjectCover({ project, compact = false }) {
  const image = project.coverImage || project.imageUrl
  if (image) return <img src={image} alt={`${project.title} project cover`} loading="lazy" className="h-full w-full object-cover" />

  return (
    <div role="img" aria-label={`${project.title} project preview`} className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${project.coverClass || 'from-sky-950 via-slate-800 to-cyan-800'}`}>
      <div aria-hidden="true" className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/10 bg-white/5" />
      <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full border border-white/10 bg-white/5" />
      <div className={`relative w-[78%] rounded-xl border border-white/20 bg-slate-950/65 p-3 shadow-2xl backdrop-blur-sm ${compact ? 'max-w-[17rem]' : 'max-w-sm p-4'}`}>
        <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 pb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-300/80" /><span className="h-1.5 w-1.5 rounded-full bg-amber-200/80" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
          <span className="ml-2 truncate text-[9px] font-medium tracking-wide text-white/55">{project.coverLabel || project.title}</span>
        </div>
        <div className="grid grid-cols-[1fr_1.35fr] gap-2 pt-3">
          <div aria-hidden="true" className="space-y-1.5 rounded-lg bg-white/5 p-2">
            <div className="h-1.5 w-3/4 rounded bg-white/35" /><div className="h-1 w-full rounded bg-white/15" /><div className="h-1 w-4/5 rounded bg-white/15" />
            <div className="mt-3 h-7 rounded bg-cyan-300/15" />
          </div>
          <div className="rounded-lg bg-white/5 p-2">
            <span aria-hidden="true" className="text-xl">{project.icon || '◈'}</span>
            <p className="mt-1 line-clamp-2 text-[10px] font-semibold leading-snug text-white/90">{project.title}</p>
            <div aria-hidden="true" className="mt-2 flex gap-1"><i className="h-1.5 w-8 rounded bg-cyan-200/50" /><i className="h-1.5 w-5 rounded bg-white/20" /><i className="h-1.5 w-6 rounded bg-white/20" /></div>
          </div>
        </div>
      </div>
    </div>
  )
}
