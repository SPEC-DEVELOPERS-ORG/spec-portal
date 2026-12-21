import { Link } from 'react-router-dom'
import Avatar from '../ui/Avatar'
import { ArrowRightIcon } from '../ui/Icons'

export default function MemberInfoCard({ user, division }) {
  const rows = [
    { label: 'Division', value: division ? `${division.icon} ${division.name}` : 'Not assigned' },
    { label: 'Role', value: user?.role === 'admin' ? 'Administrator' : 'Member' },
    {
      label: 'Status',
      value: user?.membershipStatus === 'pending' ? 'Pending review' : 'Approved',
    },
  ]

  return (
    <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">Member Info</h2>
        <Link
          to="/profile"
          className="inline-flex items-center gap-1 text-sm font-medium text-spec hover:underline"
        >
          <span>Profile</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-line bg-tint/60 p-3">
        <Avatar name={user?.name} size="md" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">
            {user?.name || 'Member'}
          </p>
          <p className="truncate text-xs text-mute">SPEC · Jimma University</p>
        </div>
      </div>

      <dl className="mt-4 divide-y divide-line text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 py-2.5 last:pb-0">
            <dt className="text-mute">{row.label}</dt>
            <dd className="truncate font-medium text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
