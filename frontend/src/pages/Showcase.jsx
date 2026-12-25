import { useCallback, useEffect, useMemo, useState } from 'react'
import ProjectCard from '../components/showcase/ProjectCard'
import ProjectDetailModal from '../components/showcase/ProjectDetailModal'
import { demoShowcaseProjects } from '../data/dashboardDemo'
import { filterShowcaseProjects } from '../data/showcaseUtils'
import { canUseSampleData } from '../data/sampleData'
import { portalApi } from '../services/portalApi'

const DIVISION_FILTERS = [
  { value: 'all', label: 'All Projects' },
  { value: 'development', label: 'Development' },
  { value: 'competitive', label: 'Competitive' },
  { value: 'capacity-development', label: 'Capacity Building' },
]
export default function Showcase() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [divisionFilter, setDivisionFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    let active = true
    portalApi.getShowcaseProjects()
      .then((data) => {
        if (!active) return
        const records = Array.isArray(data) ? data : data?.projects || []
        if (records.length || !canUseSampleData) setProjects(records)
        else setProjects(demoShowcaseProjects)
      })
      .catch(() => { if (active && canUseSampleData) setProjects(demoShowcaseProjects) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const visibleProjects = useMemo(() => filterShowcaseProjects(projects, divisionFilter), [projects, divisionFilter])
  const closeDetails = useCallback(() => setSelectedProject(null), [])

  return <div className="space-y-6 sm:space-y-7">
    <header className="rounded-2xl border border-line bg-page px-5 py-6 sm:px-8 sm:py-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-spec">Projects across SPEC Club</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Project Showcase</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mute sm:text-base">Explore software projects developed by SPEC Club members across Development, Competitive, and Capacity Building.</p>
    </header>

    <section aria-label="Project filters">
      <div className="flex max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-page p-1.5" role="group" aria-label="Filter projects by division">
        {DIVISION_FILTERS.map((filter) => <button key={filter.value} type="button" aria-pressed={divisionFilter === filter.value} onClick={() => setDivisionFilter(filter.value)} className={`min-h-9 flex-none rounded-lg px-3 py-2 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${divisionFilter === filter.value ? 'bg-spec text-white shadow-sm' : 'text-mute hover:bg-tint hover:text-ink'}`}>{filter.label}</button>)}
      </div>
    </section>

    {loading ? <p role="status" className="rounded-xl border border-line bg-page p-5 text-sm text-mute">Loading projects…</p> : visibleProjects.length === 0 ? <section className="rounded-2xl border border-dashed border-line bg-page px-6 py-12 text-center"><h2 className="text-lg font-semibold text-ink">No projects match these filters.</h2><p className="mt-2 text-sm text-mute">Try another division or status.</p></section> : <ul aria-label="Showcase projects" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">{visibleProjects.map((project) => <li key={project.id}><ProjectCard project={project} onViewProject={setSelectedProject} /></li>)}</ul>}

    <ProjectDetailModal project={selectedProject} onClose={closeDetails} />
  </div>
}
