import { LockIcon } from '../ui/Icons'

const STATUS_LABELS = {
  approved: 'Approved',
  pending: 'Pending review',
  declined: 'Declined',
}

export default function AccountInfoCard({ user, division, displayEmail }) {
  const roleLabel = user?.role
    ? user.role === 'admin'
      ? 'Administrator'
      : user.role[0].toUpperCase() + user.role.slice(1)
    : 'Not specified'

  const statusLabel = user?.membershipStatus
    ? STATUS_LABELS[user.membershipStatus] || user.membershipStatus
    : 'Not specified'

  const rows = [
    { label: 'Full name / ID', value: user?.name || 'Not provided' },
    { label: 'Email address', value: displayEmail || 'Not provided' },
    {
      label: 'Assigned division',
      value: division ? `${division.icon} ${division.name}` : 'Not assigned yet',
    },
    {
      label: 'Role',
      value: roleLabel,
    },
    { label: 'Membership status', value: statusLabel },
  ]

  return (
    <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-ink">Account Information</h2>
          <p className="mt-0.5 text-xs text-mute">
            Managed by club administrators
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-line bg-tint px-2.5 py-0.5 text-[11px] font-medium text-mute">
          <LockIcon className="h-3 w-3" />
          <span>Read-only</span>
        </span>
      </div>

      <dl className="mt-4 divide-y divide-line text-sm">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-0.5 py-3 first:pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <dt className="text-mute">{row.label}</dt>
            <dd className="truncate font-medium text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-xs leading-relaxed text-mute">
        Your assigned division, role, and approval status cannot be edited from
        your profile. Contact an administrator if any account record needs updating.
      </p>
    </section>
  )
}
