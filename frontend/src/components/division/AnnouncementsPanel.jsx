import { useEffect, useState } from 'react'
import { portalApi } from '../../services/portalApi'
import { getAnnouncementSamples } from '../../data/announcementSamples'
import { canUseSampleData } from '../../data/sampleData'

function dateLabel(value) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString()
}

export default function AnnouncementsPanel({ division }) {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    let active = true
    portalApi.getAnnouncements(division?.slug)
      .then((data) => {
        if (!active) return
        const records = Array.isArray(data) ? data : data?.announcements || []
        if (records.length || !canUseSampleData) setAnnouncements(records)
        else setAnnouncements(getAnnouncementSamples(division?.slug))
      })
      .catch(() => {
        if (active && canUseSampleData) setAnnouncements(getAnnouncementSamples(division?.slug))
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [division?.slug])

  return (
    <section aria-labelledby="announcements-heading" className="space-y-4">
      <header>
        <h2 id="announcements-heading" className="text-xl font-semibold text-ink">Announcements</h2>
        <p className="mt-1 text-sm text-mute">Club-wide and {division?.name || 'division'} updates.</p>
      </header>
      {loading ? <p role="status" className="rounded-2xl border border-line bg-page p-5 text-sm text-mute">Loading announcements…</p>
        : announcements.length === 0 ? <p className="rounded-2xl border border-dashed border-line bg-tint/50 p-6 text-sm text-mute">There are no announcements for you yet.</p>
            : <div className="grid gap-3">{announcements.map((item) => (
              <article key={item.id} className="rounded-2xl border border-line bg-page p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div><h3 className="font-semibold text-ink">{item.title}</h3><p className="mt-1 text-xs text-spec">{item.category || 'Club announcement'}</p></div>
                  {item.priority === 'important' && <span className="rounded-full bg-spec/12 px-2.5 py-1 text-xs font-semibold text-spec">Important</span>}
                </div>
                <p className="mt-1 text-xs text-mute">{item.author || 'SPEC'} · {dateLabel(item.publishedAt || item.date)}</p>
                <p className="mt-3 line-clamp-2 text-sm text-mute">{item.message || item.description}</p>
                <button type="button" onClick={() => setSelected(item)} className="mt-3 text-sm font-semibold text-spec hover:underline">Read announcement</button>
              </article>
            ))}</div>}
      {selected && <div role="dialog" aria-modal="true" aria-labelledby="announcement-title" className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelected(null)}>
        <article className="w-full max-w-xl rounded-2xl border border-line bg-page p-6" onClick={(event) => event.stopPropagation()}>
          <div className="flex items-start justify-between gap-3"><h2 id="announcement-title" className="text-xl font-semibold text-ink">{selected.title}</h2><button type="button" onClick={() => setSelected(null)} className="text-sm text-mute">Close</button></div>
          <p className="mt-2 text-xs text-mute">{selected.author || 'SPEC'} · {dateLabel(selected.publishedAt || selected.date)}</p>
          {selected.imageUrl && <img src={selected.imageUrl} alt="" className="mt-4 max-h-72 w-full rounded-xl object-cover" />}
          <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink">{selected.message || selected.description}</p>
          {selected.attachmentUrl && <a href={selected.attachmentUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-spec">Open attachment</a>}
        </article>
      </div>}
    </section>
  )
}
