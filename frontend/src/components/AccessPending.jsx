import { getUserDivision } from '../utils/access'
import { LockIcon } from './ui/Icons'

export default function AccessPending({ user }) {
  const isApproved = user?.membershipStatus === 'approved'
  const isRejected = ['rejected', 'declined'].includes(
    String(user?.membershipStatus || '').toLowerCase()
  )
  const division = getUserDivision(user)

  return (
    <main className="flex min-h-screen items-center justify-center bg-page px-4 py-10 text-ink">
      <section
        role="status"
        className="w-full max-w-xl rounded-2xl border border-line bg-page p-6 text-center shadow-sm sm:p-8"
      >
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-spec">
          <LockIcon className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-2xl font-semibold">Member access pending</h1>
        <p className="mt-2 text-sm leading-relaxed text-mute">
          {isRejected
            ? 'Your membership was not approved. Contact a SPEC administrator if you believe this decision needs review.'
            : 'Your member account needs administrator approval and a valid division assignment before you can access the portal.'}
        </p>

        <ul className="mt-5 space-y-2 text-left text-sm">
          <li className={`rounded-xl border px-4 py-3 ${isApproved ? 'border-line bg-tint/50 text-mute' : 'border-spec/30 bg-spec/10 text-ink'}`}>
            {isApproved
              ? 'Membership approved'
              : isRejected
                ? 'Membership was rejected'
                : 'Membership approval is still required'}
          </li>
          <li className={`rounded-xl border px-4 py-3 ${division ? 'border-line bg-tint/50 text-mute' : 'border-spec/30 bg-spec/10 text-ink'}`}>
            {division ? `Assigned to ${division.name} Division` : 'A division assignment is still required'}
          </li>
        </ul>

        <p className="mt-5 text-xs text-mute">
          Contact a SPEC administrator if your membership or division assignment needs review.
        </p>
      </section>
    </main>
  )
}
