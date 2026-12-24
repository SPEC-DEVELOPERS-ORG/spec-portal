import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../ui/Icons'
import ProjectCard from '../showcase/ProjectCard'

export default function RecentProjectsCard({ projects }) {
  return (
    <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-ink">Recent Projects</h2>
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

      {projects.length > 0 ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} featured />
          ))}
        </div>
      ) : (
        <p className="mt-5 rounded-xl border border-dashed border-line bg-tint/50 p-4 text-center text-sm text-mute">
          No verified projects are available yet.
        </p>
      )}
    </section>
  )
}
