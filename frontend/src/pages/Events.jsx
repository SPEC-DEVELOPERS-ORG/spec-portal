import { useMemo, useState } from 'react'
import { useAuth } from '../context/useAuth'
import { getDivision } from '../data/divisions'
import { demoEvents, getEventStatus, splitAndSortEvents } from '../data/eventsDemo'
import {
  cancelSampleRegistration,
  getMemberKey,
  getMyRegisteredEvents,
  getRegistrationState,
  loadRegistrations,
  saveRegistrations,
  submitSampleRegistration,
} from '../data/eventRegistration'
import { getEventRegistrationConfig } from '../data/eventRegistrationSamples'
import EventRegistrationModal from '../components/events/EventRegistrationModal'

function EventCard({ event, memberKey, registrations, onRegister, onCancel, feedback }) {
  const division = getDivision(event.division)
  const eventStatus = getEventStatus(event)
  const registration = getRegistrationState(event, memberKey, registrations)
  const config = getEventRegistrationConfig(event.id)
  const canRegister = registration.status === 'Register'
  const actionLabel = registration.canCancel ? 'Cancel registration'
    : registration.status

  const handleAction = () => {
    if (registration.canCancel) onCancel(event)
    else if (canRegister) onRegister(event)
  }

  return <article className="rounded-2xl border border-line bg-page p-5">
    <div className="flex flex-wrap items-center justify-between gap-2"><div className="flex flex-wrap gap-2">{division && <span className="rounded-full border border-line bg-tint px-2.5 py-1 text-xs font-medium text-ink">{division.name}</span>}<span className="rounded-full border border-line bg-page px-2.5 py-1 text-xs font-medium text-mute">{event.category || 'Event'}</span></div><span className="text-xs font-medium text-mute">{eventStatus}</span></div>
    <h3 className="mt-3 text-lg font-semibold text-ink">{event.title}</h3><p className="mt-1 text-sm leading-relaxed text-mute">{event.description}</p>
    <p className="mt-3 text-xs text-mute">{event.date || 'Date to be announced'}{event.time ? ` · ${event.time}` : ''}{event.location ? ` · ${event.location}` : ''}</p>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
      <div>{registration.status !== 'Register' && <p className="text-xs font-semibold text-ink">Registration: {registration.status}</p>}<p className="mt-1 text-xs text-mute">{registration.registeredCount} / {registration.capacity} places{registration.spotsRemaining > 0 ? ` · ${registration.spotsRemaining} left` : ''}</p>{config.requiresApproval && <p className="mt-1 text-xs text-mute">Registration requires organizer approval.</p>}</div>
      <button type="button" disabled={!canRegister && !registration.canCancel} onClick={handleAction} className="rounded-xl bg-spec px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark disabled:cursor-not-allowed disabled:opacity-60">{actionLabel}</button>
    </div>
    {feedback && <p role="status" className="mt-3 rounded-xl border border-line bg-tint/60 px-3 py-2 text-xs text-mute">{feedback}</p>}
  </article>
}

function EventSection({ title, events, memberKey, registrations, onRegister, onCancel, feedback }) {
  return <section aria-label={title} className="space-y-3"><h2 className="text-xl font-semibold text-ink">{title}</h2>{events.length ? <div className="grid gap-4 md:grid-cols-2">{events.map((event) => <EventCard key={event.id} event={event} memberKey={memberKey} registrations={registrations} onRegister={onRegister} onCancel={onCancel} feedback={feedback[event.id]} />)}</div> : <p className="rounded-xl border border-dashed border-line bg-tint/50 p-5 text-sm text-mute">No {title.toLowerCase()} are listed.</p>}</section>
}

export default function Events() {
  const { user } = useAuth()
  const [registrations, setRegistrations] = useState(loadRegistrations)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [feedback, setFeedback] = useState({})
  const [eventFilter, setEventFilter] = useState('all')
  const memberKey = getMemberKey(user)
  const events = demoEvents
  const visibleEvents = useMemo(() => eventFilter === 'mine'
    ? getMyRegisteredEvents(events, memberKey, registrations)
    : events, [eventFilter, events, memberKey, registrations])
  const { upcoming, past } = useMemo(() => splitAndSortEvents(visibleEvents), [visibleEvents])
  const initialValues = {
    fullName: user?.fullName || user?.name || '',
    email: user?.email || (user?.name?.includes('@') ? user.name : ''),
    studentId: user?.studentId || user?.student_id || '',
    message: '',
  }

  const handleSubmit = (form) => {
    const result = submitSampleRegistration(selectedEvent, memberKey, form, registrations)
    if (result.errors || result.message) return result
    try {
      saveRegistrations(result.registrations)
      setRegistrations(result.registrations)
      setSelectedEvent(null)
      setFeedback((current) => ({ ...current, [selectedEvent.id]: result.registration.status === 'pending' ? 'Registration submitted and pending approval.' : 'Registration submitted successfully.' }))
      return { success: true }
    } catch (error) {
      return { message: error.message }
    }
  }

  const handleCancel = (event) => {
    const result = cancelSampleRegistration(event, memberKey, registrations)
    if (result.message) {
      setFeedback((current) => ({ ...current, [event.id]: result.message }))
      return
    }
    try {
      saveRegistrations(result.registrations)
      setRegistrations(result.registrations)
      setFeedback((current) => ({ ...current, [event.id]: 'Registration cancelled successfully.' }))
    } catch (error) {
      setFeedback((current) => ({ ...current, [event.id]: error.message }))
    }
  }

  return <div className="space-y-7">
    <header><h1 className="text-2xl font-semibold text-ink sm:text-3xl">Events</h1><p className="mt-2 max-w-3xl text-sm text-mute">Club events across every division.</p></header>
    <div role="group" aria-label="Filter events" className="inline-flex rounded-xl border border-line bg-tint p-1">
      <button type="button" aria-pressed={eventFilter === 'all'} onClick={() => setEventFilter('all')} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${eventFilter === 'all' ? 'bg-page text-spec shadow-sm' : 'text-mute hover:text-ink'}`}>All Events</button>
      <button type="button" aria-pressed={eventFilter === 'mine'} onClick={() => setEventFilter('mine')} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${eventFilter === 'mine' ? 'bg-page text-spec shadow-sm' : 'text-mute hover:text-ink'}`}>My Registrations</button>
    </div>
    {eventFilter === 'mine' && visibleEvents.length === 0
      ? <p className="rounded-2xl border border-dashed border-line bg-tint/50 p-8 text-center text-sm text-mute">You have no event registrations yet.</p>
      : <><EventSection title="Upcoming events" events={upcoming} memberKey={memberKey} registrations={registrations} onRegister={setSelectedEvent} onCancel={handleCancel} feedback={feedback} /><EventSection title="Past events" events={past} memberKey={memberKey} registrations={registrations} onRegister={setSelectedEvent} onCancel={handleCancel} feedback={feedback} /></>}
    {selectedEvent && <EventRegistrationModal event={selectedEvent} initialValues={initialValues} onClose={() => setSelectedEvent(null)} onSubmit={handleSubmit} />}
  </div>
}
