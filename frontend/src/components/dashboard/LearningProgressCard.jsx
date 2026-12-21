import { Link } from 'react-router-dom'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CircleIcon,
  ClockIcon,
} from '../ui/Icons'

const STATUS_META = {
  completed: {
    icon: CheckCircleIcon,
    badge: 'Done',
    iconClass: 'text-spec',
    pillClass: 'bg-spec/12 text-spec',
  },
  in_progress: {
    icon: ClockIcon,
    badge: 'In progress',
    iconClass: 'text-ink',
    pillClass: 'bg-tint text-ink border border-line',
  },
  upcoming: {
    icon: CircleIcon,
    badge: 'Upcoming',
    iconClass: 'text-mute',
    pillClass: 'bg-tint text-mute',
  },
}

export default function LearningProgressCard({ roadmap, division, divisionPath }) {
  if (!roadmap) {
    return (
      <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-ink">Learning Progress</h2>
        <p className="mt-2 rounded-xl border border-dashed border-line bg-tint/50 px-4 py-5 text-sm text-mute">
          {division
            ? `A roadmap for ${division.name} is not available yet.`
            : 'You haven’t been assigned to a division yet.'}
        </p>
      </section>
    )
  }

  const percent = roadmap.totalCount
    ? Math.round((roadmap.completedCount / roadmap.totalCount) * 100)
    : 0

  return (
    <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-ink">Learning Progress</h2>
          </div>
          <p className="mt-1 text-sm text-mute">
            {division ? `${division.name} · ` : ''}
            {roadmap.stage}
          </p>
        </div>

        <Link
          to={divisionPath}
          className="inline-flex items-center gap-1 text-sm font-medium text-spec hover:underline"
        >
          <span>Open division</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      {/* Progress bar */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-ink">
            {roadmap.completedCount} of {roadmap.totalCount} milestones completed
          </span>
          <span className="text-spec">{percent}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Division roadmap progress"
          className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-tint"
        >
          <div
            className="h-full rounded-full bg-spec transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Next milestones snapshot */}
      <ul className="mt-5 divide-y divide-line">
        {roadmap.milestones.map((item) => {
          const meta = STATUS_META[item.status] || STATUS_META.upcoming
          const StatusIcon = meta.icon
          return (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
            >
              <div className="flex min-w-0 items-start gap-3">
                <StatusIcon className={`mt-0.5 h-5 w-5 flex-none ${meta.iconClass}`} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{item.title}</p>
                  <p className="text-xs text-mute">{item.duration}</p>
                </div>
              </div>
              <span className={`flex-none rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.pillClass}`}>
                {meta.badge}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
