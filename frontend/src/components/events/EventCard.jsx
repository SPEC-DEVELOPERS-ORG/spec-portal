import { getDivision } from '../../data/divisions'
import { formatEventDateParts } from '../../data/eventsDemo'
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from '../ui/Icons'

const STATUS_STYLES = {
  Ongoing: 'bg-spec text-white',
  Upcoming: 'bg-spec/12 text-spec',
  Completed: 'border border-line bg-tint text-mute',
}

export default function EventCard({ event, showDivision = false, onSelect }) {
  const dateParts = formatEventDateParts(event.date)
  const division = showDivision ? getDivision(event.division) : null
  const statusClass = STATUS_STYLES[event.status] || STATUS_STYLES.Upcoming

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-page p-5 transition duration-200 hover:-translate-y-0.5 hover:border-spec hover:shadow-sm">
      {/* Top row: date block + badges */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-14 w-13 flex-none flex-col items-center justify-center rounded-xl border border-line bg-tint text-center">
          <span className="text-[10px] font-semibold tracking-wider text-spec">
            {dateParts.month}
          </span>
          <span className="text-lg font-bold leading-none text-ink">
            {dateParts.day}
          </span>
        </div>

        <div className="flex flex-wrap justify-end gap-1.5">
          {division && (
            <span className="rounded-full border border-line bg-tint px-2.5 py-0.5 text-[11px] font-medium text-ink">
              {division.name}
            </span>
          )}
          <span className="rounded-full border border-line bg-page px-2.5 py-0.5 text-[11px] font-medium text-mute">
            {event.category}
          </span>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusClass}`}>
            {event.status}
          </span>
        </div>
      </div>

      {/* Title & short description */}
      <h3 className="mt-4 text-base font-semibold leading-snug text-ink">
        {event.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-mute">
        {event.description}
      </p>

      {/* Date, time & location/link */}
      <dl className="mt-4 space-y-1.5 text-xs text-mute">
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-4 w-4 flex-none text-spec" />
          <dt className="sr-only">Date</dt>
          <dd>{dateParts.full}</dd>
        </div>
        <div className="flex items-center gap-2">
          <ClockIcon className="h-4 w-4 flex-none text-spec" />
          <dt className="sr-only">Time</dt>
          <dd>{event.time}</dd>
        </div>
        <div className="flex items-center gap-2">
          {event.meetingLink ? (
            <ExternalLinkIcon className="h-4 w-4 flex-none text-spec" />
          ) : (
            <MapPinIcon className="h-4 w-4 flex-none text-spec" />
          )}
          <dt className="sr-only">Location</dt>
          <dd className="truncate">{event.location}</dd>
        </div>
      </dl>

      {/* Action */}
      <div className="mt-auto pt-5">
        <button
          type="button"
          onClick={(e) => onSelect(event, e.currentTarget)}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-line bg-tint px-4 py-2.5 text-sm font-semibold text-ink transition group-hover:border-spec group-hover:text-spec"
        >
          <span>View details</span>
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </article>
  )
}
