import { CheckCircleIcon } from '../ui/Icons'

export default function OverviewTab({ division }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-line bg-page p-5 sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-ink">About this division</h2>
          <p className="mt-2 text-sm leading-relaxed text-mute">
            {division.blurb} {division.activitiesOverview}
          </p>

          <h3 className="mt-6 text-base font-semibold text-ink">Main Objectives</h3>
          <ul className="mt-3 space-y-2.5">
            {division.objectives.map((objective) => (
              <li
                key={objective}
                className="flex items-start gap-3 rounded-xl border border-line bg-tint/60 p-3.5 text-sm text-ink"
              >
                <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-none text-spec" />
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-ink">Focus Areas</h2>
          <p className="mt-1 text-sm text-mute">
            Core topics practiced in {division.name}.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {division.focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-line bg-tint px-3.5 py-1.5 text-sm font-medium text-ink"
              >
                {area}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-ink">Key Activities</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {division.activities.map((activity) => (
            <article
              key={activity.title}
              className="rounded-xl border border-line bg-tint/50 p-4"
            >
              <h3 className="text-sm font-semibold text-ink">{activity.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-mute">
                {activity.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
