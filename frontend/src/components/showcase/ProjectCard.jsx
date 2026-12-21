import Photo from '../welcome/Photo'
import { getDivision } from '../../data/divisions'

const DIVISION_STYLES = {
  development: 'border-sky-300/60 bg-sky-500/15 text-sky-800 dark:text-sky-200',
  competitive: 'border-amber-300/60 bg-amber-500/15 text-amber-800 dark:text-amber-200',
  'capacity-development': 'border-violet-300/60 bg-violet-500/15 text-violet-800 dark:text-violet-200',
}

export default function ProjectCard({ project, featured = false }) {
  const division = getDivision(project.division)
  const divisionStyle = DIVISION_STYLES[division?.slug] || 'border-line bg-page/90 text-ink'
  const technologies = Array.isArray(project.technologies) ? project.technologies : []

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-page transition duration-200 hover:-translate-y-1 hover:border-spec hover:shadow-lg hover:shadow-navy/10 motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo
          src={null}
          alt={`${project.title} project preview`}
          icon={project.icon}
          tone={project.tone}
        />
        {division && (
          <span className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-sm ${divisionStyle}`}>
            <span aria-hidden="true">{division.icon} </span>{division.name}
          </span>
        )}
        {project.status && (
          <span className="absolute bottom-3 right-3 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold text-white">
            {project.status}
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${featured ? 'p-4' : 'p-5 sm:p-6'}`}>
        <h2 className={`font-semibold leading-snug text-ink ${featured ? 'text-sm' : 'text-lg'}`}>
          {project.title}
        </h2>
        <p className={`mt-2 leading-relaxed text-mute ${featured ? 'line-clamp-2 text-xs' : 'text-sm'}`}>
          {project.summary}
        </p>

        {technologies.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-4" aria-label="Technologies used">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-line bg-tint px-2.5 py-1 text-xs font-medium text-ink"
              >
                {technology}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
