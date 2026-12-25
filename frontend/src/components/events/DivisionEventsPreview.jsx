import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { demoEvents, splitAndSortEvents } from '../../data/eventsDemo'
import { portalApi } from '../../services/portalApi'
import { ArrowRightIcon, CalendarIcon } from '../ui/Icons'
import { canUseSampleData } from '../../data/sampleData'

export default function DivisionEventsPreview({ division }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    portalApi.getEvents()
      .then((data) => {
        if (!active) return
        const records = Array.isArray(data) ? data : data?.events || []
        const divisionRecords = records.filter((event) => event.division === division.slug)
        if (divisionRecords.length || !canUseSampleData) setEvents(divisionRecords)
        else {
          setEvents(demoEvents.filter((event) => event.division === division.slug))
        }
      })
      .catch(() => {
        if (active && canUseSampleData) {
          setEvents(demoEvents.filter((event) => event.division === division.slug))
        }
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [division.slug])

  const upcoming = useMemo(() => splitAndSortEvents(events).upcoming.slice(0, 2), [events])

  return <section aria-labelledby="division-events-heading" className="space-y-4">
    <header className="flex flex-wrap items-center justify-between gap-3"><div><h2 id="division-events-heading" className="text-xl font-semibold text-ink">Upcoming events</h2><p className="mt-1 text-sm text-mute">For {division.name} Division.</p></div><Link to="/events" className="inline-flex items-center gap-1.5 text-sm font-semibold text-spec hover:underline">View all events<ArrowRightIcon className="h-4 w-4" /></Link></header>
    {loading ? <p role="status" className="rounded-xl border border-line bg-page p-5 text-sm text-mute">Loading division events…</p> : upcoming.length === 0 ? <div className="rounded-2xl border border-dashed border-line bg-tint/50 p-6 text-center"><CalendarIcon className="mx-auto h-5 w-5 text-mute" /><p className="mt-2 text-sm text-mute">No upcoming events are listed for this division.</p></div> : <ul className="grid gap-3 sm:grid-cols-2">{upcoming.map((event) => <li key={event.id} className="rounded-2xl border border-line bg-page p-4"><p className="text-xs font-medium text-spec">{event.category} · {event.date}</p><h3 className="mt-2 font-semibold text-ink">{event.title}</h3></li>)}</ul>}
  </section>
}
