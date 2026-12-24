import { useEffect, useRef } from 'react'
import { getDivision } from '../../data/divisions'
import { isValidProjectUrl } from '../../data/showcaseUtils'
import { resolveProjectContributors } from '../../data/projectContributors'
import ProjectCover from './ProjectCover'

export default function ProjectDetailModal({ project, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    if (!project) return undefined
    closeRef.current?.focus()
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = oldOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null
  const division = getDivision(project.division)
  const contributors = resolveProjectContributors(project)
  const links = [
    ['GitHub repository', project.githubUrl || project.repositoryUrl],
    ['Live project', project.liveUrl || project.demoUrl],
  ].filter(([, url]) => isValidProjectUrl(url))

  return <div role="dialog" aria-modal="true" aria-labelledby="project-detail-title" onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-[1px] sm:p-5">
    <section onClick={(event) => event.stopPropagation()} className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-page text-ink shadow-2xl">
      <div className="relative aspect-[16/8] min-h-44 overflow-hidden sm:min-h-56"><ProjectCover project={project} /><button ref={closeRef} type="button" onClick={onClose} aria-label="Close project details" className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-xl text-white hover:bg-slate-950">×</button></div>
      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2"><span className="rounded-full border border-line bg-tint px-2.5 py-1 text-xs font-medium text-ink">{division?.name || project.division}</span><span className="rounded-full border border-line bg-tint px-2.5 py-1 text-xs font-medium text-ink">{project.status}</span></div>
        <h2 id="project-detail-title" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mute sm:text-base">{project.description || project.details || project.summary}</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {project.problem && <section><h3 className="text-sm font-semibold">The problem</h3><p className="mt-1.5 text-sm leading-relaxed text-mute">{project.problem}</p></section>}
          {project.solution && <section><h3 className="text-sm font-semibold">The approach</h3><p className="mt-1.5 text-sm leading-relaxed text-mute">{project.solution}</p></section>}
        </div>
        {project.features?.length > 0 && <section className="mt-6"><h3 className="text-sm font-semibold">Main features</h3><ul className="mt-2 grid gap-2 text-sm text-mute sm:grid-cols-2">{project.features.map((feature) => <li key={feature} className="flex items-start gap-2"><span className="mt-0.5 text-spec" aria-hidden="true">✓</span>{feature}</li>)}</ul></section>}
        {project.technologies?.length > 0 && <section className="mt-6"><h3 className="text-sm font-semibold">Technologies</h3><div className="mt-2 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-lg border border-line bg-tint px-2.5 py-1 text-xs font-medium">{technology}</span>)}</div></section>}
        {contributors.length > 0 && <section className="mt-6"><h3 className="text-sm font-semibold">Contributors</h3><ul className="mt-2 grid gap-2 sm:grid-cols-2">{contributors.map((contributor) => <li key={contributor.memberId || contributor.name} className="rounded-xl border border-line bg-tint/50 px-3 py-2.5"><p className="text-sm font-medium">{contributor.name}</p><p className="mt-0.5 text-xs text-mute">{contributor.role || 'Contributor'}</p></li>)}</ul></section>}
        {links.length > 0 && <div className="mt-6 flex flex-wrap gap-2">{links.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-spec px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-spec/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spec">{label}<span aria-hidden="true">↗</span></a>)}</div>}
      </div>
    </section>
  </div>
}
