import { CheckCircleIcon, CircleIcon, ClockIcon } from '../ui/Icons'

const STATUS_META = {
  completed: {
    icon: CheckCircleIcon,
    label: 'Done',
    iconClass: 'text-spec',
    pillClass: 'bg-spec/12 text-spec',
  },
  in_progress: {
    icon: ClockIcon,
    label: 'In progress',
    iconClass: 'text-ink',
    pillClass: 'border border-line bg-tint text-ink',
  },
  upcoming: {
    icon: CircleIcon,
    label: 'Upcoming',
    iconClass: 'text-mute',
    pillClass: 'bg-tint text-mute',
  },
}

export default function RoadmapTab({ stages }) {
  if (!stages || stages.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-line bg-tint/50 p-8 text-center">
        <p className="text-sm text-mute">No roadmap stages are available yet.</p>
      </section>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-ink">Learning Roadmap</h2>
      </div>

      <ol className="space-y-4">
        {stages.map((stage) => (
          <li
            key={stage.stage}
            className="rounded-2xl border border-line bg-page p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-spec text-sm font-semibold text-white">
                  {stage.stage}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-sm text-mute">{stage.summary}</p>
                </div>
              </div>
            </div>

            {/* Milestones */}
            <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-tint/40 px-4">
              {stage.milestones.map((milestone) => {
                const meta = STATUS_META[milestone.status] || STATUS_META.upcoming
                const StatusIcon = meta.icon
                return (
                  <li
                    key={milestone.title}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <StatusIcon
                        className={`mt-0.5 h-5 w-5 flex-none ${meta.iconClass}`}
                      />
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {milestone.title}
                        </p>
                        <p className="text-xs text-mute">{milestone.duration}</p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.pillClass}`}
                    >
                      {meta.label}
                    </span>
                  </li>
                )
              })}
            </ul>

            {/* Expected skills */}
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-mute">
                Skills you will develop
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {stage.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-tint px-3 py-1 text-xs font-medium text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
