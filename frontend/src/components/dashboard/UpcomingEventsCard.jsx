import { Link } from 'react-router-dom'
import { formatEventDateParts } from '../../data/eventsDemo'
import { ArrowRightIcon, ClockIcon, MapPinIcon } from '../ui/Icons'

const STATUS_STYLES = {
  Ongoing: 'bg-spec text-white',
  Upcoming: 'border border-line bg-page text-spec',
}

export default function UpcomingEventsCard({ events }) {
  return (
    <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-ink">Upcoming Events</h2>
        </div>
        <Link
          to="/events"
          className="inline-flex items-center gap-1 text-sm font-medium text-spec hover:underline"
        >
          <span>View all</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      {events.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-line bg-tint p-4 text-center text-sm text-mute">
          No upcoming events scheduled yet.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {events.map((event) => {
            const dateParts = formatEventDateParts(event.date)
            const statusClass = STATUS_STYLES[event.status] || STATUS_STYLES.Upcoming
            return (
              <li
                key={event.id}
                className="flex gap-3.5 rounded-xl border border-line bg-tint/60 p-3.5 transition hover:border-spec"
              >
                <div className="flex h-14 w-12 flex-none flex-col items-center justify-center rounded-xl border border-line bg-page text-center">
                  <span className="text-[10px] font-semibold tracking-wider text-spec">
                    {dateParts.month}
                  </span>
                  <span className="text-lg font-bold leading-none text-ink">
                    {dateParts.day}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-block rounded-full border border-line bg-page px-2 py-0.5 text-[11px] font-medium text-mute">
                      {event.category}
                    </span>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusClass}`}>
                      {event.status}
                    </span>
                  </div>
                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-ink">
                    {event.title}
                  </h3>
                  <div className="mt-1.5 space-y-0.5 text-xs text-mute">
                    <p className="flex items-center gap-1.5">
                      <ClockIcon className="h-3.5 w-3.5 flex-none" />
                      <span className="truncate">{event.time}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPinIcon className="h-3.5 w-3.5 flex-none" />
                      <span className="truncate">{event.location}</span>
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
