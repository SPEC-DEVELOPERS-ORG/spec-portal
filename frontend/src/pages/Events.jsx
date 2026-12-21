import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { divisions } from '../data/divisions'
import {
  getVisibleEventsForUser,
  splitAndSortEvents,
} from '../data/eventsDemo'
import { getUserDivision, isAdmin } from '../utils/access'
import EventCard from '../components/events/EventCard'
import EventDetailModal from '../components/events/EventDetailModal'
import { ArrowRightIcon, CalendarIcon, ShowcaseIcon } from '../components/ui/Icons'

export default function Events() {
  const { user } = useAuth()
  const admin = isAdmin(user)
  const assignedDivision = getUserDivision(user)

  const [selectedEvent, setSelectedEvent] = useState(null)
  const [adminDivisionFilter, setAdminDivisionFilter] = useState('all')
  const triggerRef = useRef(null)

  const openEventDetails = (event, triggerEl) => {
    triggerRef.current = triggerEl
    setSelectedEvent(event)
  }

  const closeEventDetails = () => {
    setSelectedEvent(null)
    triggerRef.current?.focus()
  }

  // Unassigned non-admin members cannot browse any division's events.
  if (!admin && !assignedDivision) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <header>
          <h1 className="text-2xl font-semibold text-ink sm:text-3xl">Events</h1>
          <p className="mt-1 text-sm text-mute sm:text-base">
            Workshops, contests, and sessions for your assigned division.
          </p>
        </header>

        <section
          aria-live="polite"
          className="rounded-2xl border border-line bg-page p-8 text-center"
        >
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-spec">
            <CalendarIcon className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-xl font-semibold text-ink">
            No division events available yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-mute">
            You haven&apos;t been assigned to a division yet. Once an administrator
            assigns your division, its upcoming and past events will appear here.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/home"
              className="inline-flex items-center rounded-xl border border-line bg-tint px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-spec"
            >
              Back to Dashboard
            </Link>
            <Link
              to="/showcase"
              className="inline-flex items-center gap-2 rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark"
            >
              <ShowcaseIcon className="h-4 w-4" />
              <span>Explore Showcase</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    )
  }

  // Strictly scoped for members; admins can see all and optionally narrow by division.
  const visibleEvents = getVisibleEventsForUser(user)
  const filteredEvents =
    admin && adminDivisionFilter !== 'all'
      ? visibleEvents.filter((event) => event.division === adminDivisionFilter)
      : visibleEvents

  const { upcoming, past } = splitAndSortEvents(filteredEvents)

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-col gap-4 rounded-2xl border border-line bg-page p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold text-ink sm:text-3xl">
              {admin ? 'Division Events' : `${assignedDivision.name} Events`}
            </h1>
            {admin && (
              <span className="rounded-full bg-spec/12 px-2.5 py-0.5 text-xs font-semibold text-spec">
                Admin view
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm text-mute">
            {admin
              ? 'View upcoming and past sessions across SPEC divisions.'
              : `Sessions, workshops, and activities for the ${assignedDivision.name} Division.`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-full border border-line bg-tint px-3 py-1.5 text-ink">
            {upcoming.length} upcoming
          </span>
          <span className="rounded-full border border-line bg-tint px-3 py-1.5 text-mute">
            {past.length} past
          </span>
        </div>
      </header>

      {/* Admin-only division filter (members never see other divisions) */}
      {admin && (
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter events by division"
        >
          <button
            type="button"
            aria-pressed={adminDivisionFilter === 'all'}
            onClick={() => setAdminDivisionFilter('all')}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition ${
              adminDivisionFilter === 'all'
                ? 'bg-spec text-white'
                : 'border border-line bg-page text-ink hover:border-spec'
            }`}
          >
            All divisions
          </button>
          {divisions.map((div) => (
            <button
              key={div.slug}
              type="button"
              aria-pressed={adminDivisionFilter === div.slug}
              onClick={() => setAdminDivisionFilter(div.slug)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition ${
                adminDivisionFilter === div.slug
                  ? 'bg-spec text-white'
                  : 'border border-line bg-page text-ink hover:border-spec'
              }`}
            >
              {div.icon} {div.name}
            </button>
          ))}
        </div>
      )}

      {/* Upcoming & ongoing events */}
      <section aria-labelledby="upcoming-events-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="upcoming-events-heading" className="text-xl font-semibold text-ink">
            Upcoming Events
          </h2>
          <p className="text-xs text-mute">
            Sorted chronologically (ongoing first)
          </p>
        </div>

        {upcoming.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-tint/50 p-8 text-center">
            <p className="text-sm text-mute">
              No upcoming events scheduled right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {upcoming.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                showDivision={admin}
                onSelect={openEventDetails}
              />
            ))}
          </div>
        )}
      </section>

      {/* Past events */}
      <section aria-labelledby="past-events-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="past-events-heading" className="text-xl font-semibold text-ink">
            Past Events
          </h2>
          <p className="text-xs text-mute">Most recent first</p>
        </div>

        {past.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-tint/50 p-8 text-center">
            <p className="text-sm text-mute">No past events recorded yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {past.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                showDivision={admin}
                onSelect={openEventDetails}
              />
            ))}
          </div>
        )}
      </section>

      {selectedEvent && (
        <EventDetailModal event={selectedEvent} onClose={closeEventDetails} />
      )}
    </div>
  )
}
