import { useState } from 'react'
import { BookOpenIcon, ExternalLinkIcon } from '../ui/Icons'

const RESOURCE_TYPES = ['All', 'Documentation', 'Tutorial', 'Practice', 'Guide']

export default function ResourcesTab({ resources }) {
  const [filter, setFilter] = useState('All')

  const filtered = resources.filter(
    (item) => filter === 'All' || item.type === filter
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-ink">Learning Resources</h2>
          <p className="mt-0.5 text-xs text-mute">
            Curated guides, official docs, and tutorials for your division.
          </p>
        </div>

        {/* Category filter pills — no search bar */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter resources by type">
          {RESOURCE_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={filter === type}
              onClick={() => setFilter(type)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                filter === type
                  ? 'bg-spec text-white'
                  : 'border border-line bg-page text-ink hover:border-spec'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line bg-tint/50 p-8 text-center">
          <p className="text-sm text-mute">
            No {filter !== 'All' ? filter.toLowerCase() : ''} resources available yet.
          </p>
          {filter !== 'All' && (
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="mt-3 cursor-pointer text-sm font-medium text-spec hover:underline"
            >
              Show all resources
            </button>
          )}
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((resource) => (
            <article
              key={resource.id}
              className="flex flex-col rounded-2xl border border-line bg-page p-5 transition hover:border-spec"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-tint text-spec">
                  <BookOpenIcon className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-line bg-tint px-2.5 py-0.5 text-xs font-medium text-mute">
                  {resource.type}
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold text-ink">
                {resource.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-mute">
                {resource.description}
              </p>

              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-spec hover:underline"
              >
                <span>Open resource</span>
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
