import { Link } from 'react-router-dom'

export default function StatCard({ icon: Icon, label, value, hint, to }) {
  const content = (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-page p-5 transition hover:border-spec">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-mute">{label}</p>
        <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-tint text-spec">
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-4">
        <p className="truncate text-2xl font-semibold text-ink">{value}</p>
        {hint && <p className="mt-1 text-xs text-mute">{hint}</p>}
      </div>
    </div>
  )

  if (to) {
    return (
      <Link
        to={to}
        className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-spec"
      >
        {content}
      </Link>
    )
  }

  return content
}
