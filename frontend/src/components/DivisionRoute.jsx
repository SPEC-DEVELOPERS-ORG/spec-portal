import { Link, Outlet, useParams } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getDivision } from '../data/divisions'
import { canAccessDivision, getUserDivision, isAdmin } from '../utils/access'
import { ArrowRightIcon, LayersIcon, LockIcon, ShowcaseIcon } from './ui/Icons'

export default function DivisionRoute() {
  const { slug } = useParams()
  const { user } = useAuth()

  const targetDivision = getDivision(slug)
  const assignedDivision = getUserDivision(user)

  // Invalid division slug
  if (!targetDivision) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-page p-8 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-spec">
          <LayersIcon className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-2xl font-semibold text-ink">
          Division not found
        </h1>
        <p className="mt-2 text-sm text-mute">
          The requested division does not exist.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {assignedDivision && (
            <Link
              to={`/divisions/${assignedDivision.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark"
            >
              <span>Go to {assignedDivision.name}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          )}
          <Link
            to="/home"
            className="inline-flex items-center rounded-xl border border-line bg-tint px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-spec"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  // Authenticated member with no assigned division (admins retain access)
  if (!isAdmin(user) && !assignedDivision) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-page p-8 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-spec">
          <LayersIcon className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-2xl font-semibold text-ink">
          You haven&apos;t been assigned to a division yet.
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-mute">
          Division details are available only after an administrator assigns you
          to a division. You can still explore the shared Showcase in the meantime.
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
          </Link>
        </div>
      </div>
    )
  }

  // Member attempting to open another division via URL manipulation
  if (!canAccessDivision(user, targetDivision.slug)) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-page p-8 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-spec">
          <LockIcon className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-2xl font-semibold text-ink">
          Access restricted
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-mute">
          {targetDivision.name} Division details are only accessible to members
          assigned to that division. You are assigned to{' '}
          <strong className="font-semibold text-ink">
            {assignedDivision.name} Division
          </strong>
          .
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to={`/divisions/${assignedDivision.slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark"
          >
            <span>Open {assignedDivision.name}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            to="/home"
            className="inline-flex items-center rounded-xl border border-line bg-tint px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-spec"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return <Outlet />
}
