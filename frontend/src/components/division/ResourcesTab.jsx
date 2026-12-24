import { useMemo, useState } from 'react'
import { BookOpenIcon, ExternalLinkIcon } from '../ui/Icons'

function getCategory(resource) {
  return resource.category || resource.type || 'Other'
}

function getResourceDate(resource) {
  const value = resource.updatedAt || resource.uploadedAt
  if (!value) return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

function formatDate(date) {
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function ResourcesTab({ resources = [] }) {
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')

  const categories = useMemo(
    () => [...new Set(resources.map(getCategory))].sort((a, b) => a.localeCompare(b)),
    [resources]
  )
  const hasDates = resources.some((resource) => getResourceDate(resource))

  const visibleResources = useMemo(() => {
    const filtered = resources.filter(
      (resource) => categoryFilter === 'All' || getCategory(resource) === categoryFilter
    )
    if (!hasDates) return filtered

    return [...filtered].sort((a, b) => {
      const firstDate = getResourceDate(a)?.getTime()
      const secondDate = getResourceDate(b)?.getTime()
      if (firstDate == null && secondDate == null) return 0
      if (firstDate == null) return 1
      if (secondDate == null) return -1
      return sortOrder === 'newest' ? secondDate - firstDate : firstDate - secondDate
    })
  }, [categoryFilter, hasDates, resources, sortOrder])

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">Resources</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mute sm:text-base">Guides, documentation, and practice material for your division.</p>
      </header>

      {resources.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter resources by category">
            <button
              type="button"
              aria-pressed={categoryFilter === 'All'}
              onClick={() => setCategoryFilter('All')}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${categoryFilter === 'All' ? 'bg-spec text-white' : 'border border-line bg-page text-ink hover:border-spec'}`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={categoryFilter === category}
                onClick={() => setCategoryFilter(category)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${categoryFilter === category ? 'bg-spec text-white' : 'border border-line bg-page text-ink hover:border-spec'}`}
              >
                {category}
              </button>
            ))}
          </div>

          {hasDates && (
            <label className="flex items-center gap-2 text-xs font-medium text-mute">
              Sort by
              <select
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                className="rounded-lg border border-line bg-page px-3 py-2 text-sm text-ink outline-none focus:border-spec"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
            </label>
          )}
        </div>
      )}

      {visibleResources.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line bg-tint/50 p-8 text-center">
          <p className="text-sm text-mute">
            {resources.length === 0
              ? 'No resources are currently listed for this division.'
              : `No ${categoryFilter.toLowerCase()} resources match this filter.`}
          </p>
          {resources.length > 0 && categoryFilter !== 'All' && (
            <button
              type="button"
              onClick={() => setCategoryFilter('All')}
              className="mt-3 cursor-pointer text-sm font-semibold text-spec hover:underline"
            >
              Clear filter
            </button>
          )}
        </section>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleResources.map((resource) => {
            const fileUrl = resource.downloadUrl || resource.fileUrl
            const href = fileUrl || resource.url
            const isDownload = Boolean(fileUrl)
            const date = getResourceDate(resource)
            const typeLabel = resource.fileType || resource.type

            return (
              <li key={resource.id}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-page p-5 transition hover:border-spec">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-tint text-spec">
                      <BookOpenIcon className="h-5 w-5" />
                    </span>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      <span className="rounded-full border border-line bg-tint px-2.5 py-1 text-xs font-medium text-ink">
                        {getCategory(resource)}
                      </span>
                      {typeLabel && typeLabel !== getCategory(resource) && (
                        <span className="rounded-full border border-line bg-page px-2.5 py-1 text-xs font-medium text-mute">
                          {typeLabel}
                        </span>
                      )}
                      {isDownload && <span className="rounded-full border border-line bg-page px-2.5 py-1 text-xs font-medium text-mute">Downloadable file</span>}
                    </div>
                  </div>

                  <h2 className="mt-4 text-base font-semibold text-ink">{resource.title}</h2>
                  {resource.description && (
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-mute">{resource.description}</p>
                  )}
                  {date && (
                    <p className="mt-3 text-xs text-mute">
                      {resource.updatedAt ? 'Updated' : 'Added'} {formatDate(date)}
                    </p>
                  )}

                  {href && (
                    <a
                      href={href}
                      download={isDownload ? true : undefined}
                      target={isDownload ? undefined : '_blank'}
                      rel={isDownload ? undefined : 'noopener noreferrer'}
                      className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-spec hover:underline"
                    >
                      {isDownload ? 'Download resource' : 'Open resource'}
                      {!isDownload && <ExternalLinkIcon className="h-4 w-4" />}
                    </a>
                  )}
                </article>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
