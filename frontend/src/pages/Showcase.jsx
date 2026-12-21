import { demoShowcaseProjects } from '../data/dashboardDemo'
import ProjectCard from '../components/showcase/ProjectCard'

export default function Showcase() {
  return (
    <div className="space-y-6">
      <header className="relative overflow-hidden rounded-2xl bg-spec p-6 text-white sm:p-8">
        <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-12 h-44 w-44 rounded-full border border-white/15" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-32 h-36 w-36 rounded-full border border-white/15" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
            Across every division
          </p>
          <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">SPEC Project Showcase</h1>
          <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            Explore projects and ideas shared across Development, Competitive, and Capacity Building.
          </p>
        </div>
      </header>

      <section aria-label="Showcase projects">
        {demoShowcaseProjects.length > 0 ? (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-ink">
                Projects <span className="text-mute">({demoShowcaseProjects.length})</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {demoShowcaseProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-page px-6 py-12 text-center">
            <h2 className="text-lg font-semibold text-ink">No projects to show yet</h2>
            <p className="mt-2 text-sm text-mute">
              Check back when projects have been added to the Showcase.
            </p>
          </div>
        )}
      </section>

    </div>
  )
}
