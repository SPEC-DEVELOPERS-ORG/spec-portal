import { useEffect, useRef } from 'react'
import { getDivision } from '../../data/divisions'
import { formatEventDateParts } from '../../data/eventsDemo'
import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  CloseIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from '../ui/Icons'

const STATUS_STYLES = {
  Ongoing: 'bg-spec text-white',
  Upcoming: 'bg-spec/12 text-spec',
  Completed: 'border border-line bg-tint text-mute',
}

export default function EventDetailModal({ event, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    closeBtnRef.current?.focus()
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  if (!event) return null

  const dateParts = formatEventDateParts(event.date)
  const division = getDivision(event.division)
  const statusClass = STATUS_STYLES[event.status] || STATUS_STYLES.Upcoming

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[1px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-line bg-page p-6 text-ink shadow-xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {division && (
              <span className="rounded-full border border-line bg-tint px-2.5 py-0.5 text-xs font-medium text-ink">
                {division.icon} {division.name}
              </span>
            )}
            <span className="rounded-full border border-line bg-page px-2.5 py-0.5 text-xs font-medium text-mute">
              {event.category}
            </span>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusClass}`}>
              {event.status}
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="inline-flex h-9 w-9 flex-none cursor-pointer items-center justify-center rounded-xl text-mute transition hover:bg-tint hover:text-ink"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <h2
          id="event-modal-title"
          className="mt-4 text-xl font-semibold leading-snug text-ink sm:text-2xl"
        >
          {event.title}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-mute">
          {event.details || event.description}
        </p>

        {/* Metadata block */}
        <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-line bg-tint/60 p-4 text-sm sm:grid-cols-2">
          <div className="flex items-start gap-2.5">
            <CalendarIcon className="mt-0.5 h-4 w-4 flex-none text-spec" />
            <div>
              <dt className="text-xs font-medium text-mute">Date</dt>
              <dd className="font-medium text-ink">{dateParts.full}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <ClockIcon className="mt-0.5 h-4 w-4 flex-none text-spec" />
            <div>
              <dt className="text-xs font-medium text-mute">Time</dt>
              <dd className="font-medium text-ink">{event.time}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5 sm:col-span-2">
            <MapPinIcon className="mt-0.5 h-4 w-4 flex-none text-spec" />
            <div className="min-w-0">
              <dt className="text-xs font-medium text-mute">Location</dt>
              <dd className="font-medium text-ink">{event.location}</dd>
              {event.meetingLink && (
                <a
                  href={event.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-spec hover:underline"
                >
                  <span>Join meeting link</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </dl>

        {/* Agenda */}
        {event.agenda?.length > 0 && (
          <div className="mt-5">
            <h3 className="text-sm font-semibold text-ink">Session Overview</h3>
            <ul className="mt-2.5 space-y-2">
              {event.agenda.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-mute"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 flex-none text-spec" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
