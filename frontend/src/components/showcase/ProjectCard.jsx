import { getDivision } from '../../data/divisions'
import { resolveProjectContributors } from '../../data/projectContributors'
import ProjectCover from './ProjectCover'

const STATUS_STYLE = {
  Completed: 'border-emerald-300/60 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200',
  'In Progress': 'border-sky-300/60 bg-sky-500/10 text-sky-800 dark:text-sky-200',
  Concept: 'border-violet-300/60 bg-violet-500/10 text-violet-800 dark:text-violet-200',
}

function initials(name = '') {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase() || 'M'
}

export default function ProjectCard({ project, featured = false, onViewProject }) {
  const division = getDivision(project.division)
  const technologies = Array.isArray(project.technologies) ? project.technologies : []
  const contributors = resolveProjectContributors(project)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-page transition duration-200 hover:-translate-y-1 hover:border-spec hover:shadow-lg hover:shadow-navy/10 motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative aspect-[16/10] overflow-hidden"><ProjectCover project={project} compact={featured} />
        {division && <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-slate-950/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">{division.name}</span>}
        {project.status && <span className={`absolute bottom-3 right-3 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm ${STATUS_STYLE[project.status] || 'border-white/20 bg-slate-950/65 text-white'}`}>{project.status}</span>}
      </div>
      <div className={`flex flex-1 flex-col ${featured ? 'p-4' : 'p-5'}`}>
        <h2 className={`font-semibold leading-snug text-ink ${featured ? 'text-sm' : 'text-lg'}`}>{project.title}</h2>
        <p className={`mt-2 leading-relaxed text-mute ${featured ? 'line-clamp-2 text-xs' : 'line-clamp-3 text-sm'}`}>{project.summary}</p>
        {technologies.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">{technologies.slice(0, featured ? 3 : 5).map((technology) => <span key={technology} className="rounded-md border border-line bg-tint px-2 py-1 text-[11px] font-medium text-ink">{technology}</span>)}</div>}
        {!featured && <div className="mt-4 flex min-h-8 items-center justify-between gap-3 border-t border-line pt-3">
          <div className="flex min-w-0 items-center" aria-label={contributors.length ? `Contributors: ${contributors.map((c) => c.name).join(', ')}` : 'No contributor details available'}>
            {contributors.slice(0, 4).map((contributor, index) => <span key={contributor.memberId || contributor.name} title={`${contributor.name} · ${contributor.role || 'Contributor'}`} className={`-ml-1.5 flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border-2 border-page bg-spec/15 text-[9px] font-bold text-spec first:ml-0 ${index > 0 ? '' : ''}`}>{contributor.avatarUrl ? <img src={contributor.avatarUrl} alt="" className="h-full w-full object-cover" /> : initials(contributor.name)}</span>)}
            {contributors.length > 0 && <span className="ml-2 truncate text-xs text-mute">{contributors.length} {contributors.length === 1 ? 'contributor' : 'contributors'}</span>}
          </div>
          {onViewProject && <button type="button" onClick={() => onViewProject(project)} className="inline-flex flex-none items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-semibold text-spec transition hover:bg-spec/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spec">View Project <span aria-hidden="true">↗</span></button>}
        </div>}
      </div>
    </article>
  )
}
