import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../ui/Icons'
import ProjectCard from '../showcase/ProjectCard'

export default function RecentProjectsCard({ projects }) {
  return (
    <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-ink">Showcase Preview</h2>
            <span className="rounded-full bg-tint px-2.5 py-0.5 text-[11px] font-medium text-mute">
              Member-only
            </span>
          </div>
          <p className="mt-1 text-sm text-mute">
            Recent completed and ongoing club projects.
          </p>
        </div>

        <Link
          to="/showcase"
          className="inline-flex items-center gap-1 text-sm font-medium text-spec hover:underline"
        >
          <span>View Showcase</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} featured />
        ))}
      </div>
    </section>
  )
}
