import { Link } from 'react-router-dom'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CircleIcon,
  ClockIcon,
} from '../ui/Icons'

const MILESTONE_STATUS = {
  completed: {
    icon: CheckCircleIcon,
    label: 'Completed',
    iconClass: 'text-spec',
    pillClass: 'bg-spec/12 text-spec',
  },
  in_progress: {
    icon: ClockIcon,
    label: 'In Progress',
    iconClass: 'text-spec',
    pillClass: 'border border-spec/30 bg-spec/10 text-spec',
  },
  upcoming: {
    icon: CircleIcon,
    label: 'Upcoming',
    iconClass: 'text-mute',
    pillClass: 'bg-tint text-mute',
  },
}

function getStageStatus(stage) {
  const statuses = (stage.milestones || []).map((milestone) => milestone.status)
  if (statuses.length && statuses.every((status) => status === 'completed')) return 'completed'
  if (statuses.includes('in_progress')) return 'in_progress'
  return 'upcoming'
}

export default function RoadmapTab({ stages, divisionSlug }) {
  if (!stages || stages.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-line bg-tint/50 p-8 text-center">
        <h1 className="text-2xl font-semibold text-ink">Roadmap</h1>
        <p className="mt-2 text-sm text-mute">No roadmap stages are available yet.</p>
      </section>
    )
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">Roadmap</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mute sm:text-base">Learning stages, activities, objectives, and linked resources for your division.</p>
      </header>

      <section aria-label="Overall roadmap progress" className="flex flex-col gap-2 rounded-2xl border border-line bg-tint/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-ink">Overall progress</h2>
          <p className="mt-0.5 text-xs text-mute">
            Personal task completion is not saved, so a completion percentage is unavailable.
          </p>
        </div>
        <span className="inline-flex w-fit rounded-full border border-line bg-page px-3 py-1 text-xs font-semibold text-mute">
          Not tracked
        </span>
      </section>

      <ol className="relative space-y-4 before:absolute before:bottom-5 before:left-[17px] before:top-5 before:w-px before:bg-line">
        {stages.map((stage) => {
          const statusKey = getStageStatus(stage)
          const stageStatus = MILESTONE_STATUS[statusKey]
          const StageIcon = stageStatus.icon

          return (
            <li key={stage.stage} className="relative pl-10">
              <span className={`absolute left-0 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-page ${statusKey === 'completed' ? 'bg-spec text-white' : 'bg-tint text-spec'}`}>
                <span className="sr-only">Stage {stage.stage}</span>
                {statusKey === 'completed' ? <CheckCircleIcon className="h-5 w-5" /> : <span className="text-sm font-semibold">{stage.stage}</span>}
              </span>

              <details open={statusKey === 'in_progress'} className="group rounded-2xl border border-line bg-page shadow-sm">
                <summary className="flex cursor-pointer list-none items-start gap-3 p-4 marker:hidden focus-visible:outline-2 focus-visible:outline-spec sm:p-5 [&::-webkit-details-marker]:hidden">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-mute">Stage {stage.stage}</span>
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${stageStatus.pillClass}`}>
                        <StageIcon className="h-3.5 w-3.5" />
                        {stageStatus.label}
                      </span>
                    </div>
                    <h2 className="mt-2 text-base font-semibold text-ink sm:text-lg">{stage.title}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-mute">{stage.summary}</p>
                  </div>
                  <ArrowRightIcon className="mt-1 h-5 w-5 flex-none text-mute transition-transform group-open:rotate-90" />
                </summary>

                <div className="space-y-5 border-t border-line px-4 py-4 sm:px-5">
                  {stage.skills?.length > 0 && (
                    <section aria-label={`Learning objectives for ${stage.title}`}>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-mute">Skills to develop</h3>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {stage.skills.map((skill) => (
                          <li key={skill} className="rounded-full border border-line bg-tint px-3 py-1.5 text-xs font-medium text-ink">{skill}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {stage.milestones?.length > 0 && (
                    <section aria-label={`Tasks for ${stage.title}`}>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-mute">Activities and tasks</h3>
                      <ul className="mt-2 divide-y divide-line rounded-xl border border-line bg-tint/40 px-3 sm:px-4">
                        {stage.milestones.map((milestone) => {
                          const meta = MILESTONE_STATUS[milestone.status] || MILESTONE_STATUS.upcoming
                          const StatusIcon = meta.icon
                          return (
                            <li key={milestone.title} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
                              <div className="flex min-w-0 items-start gap-2.5">
                                <StatusIcon className={`mt-0.5 h-5 w-5 flex-none ${meta.iconClass}`} />
                                <span className="text-sm font-medium text-ink">{milestone.title}</span>
                              </div>
                              <div className="flex flex-wrap items-center gap-2 pl-7 sm:pl-0">
                                {milestone.duration && <span className="text-xs text-mute">{milestone.duration}</span>}
                                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${meta.pillClass}`}>{meta.label}</span>
                              </div>
                            </li>
                          )
                        })}
                      </ul>
                    </section>
                  )}

                </div>
              </details>
            </li>
          )
        })}
      </ol>
      <Link to={`/divisions/${divisionSlug}?tab=resources`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-spec hover:underline">Browse division resources<ArrowRightIcon className="h-4 w-4" /></Link>
    </div>
  )
}
