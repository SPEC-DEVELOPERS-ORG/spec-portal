import { Link, Outlet, useParams } from 'react-router-dom'
import { getDivision } from '../data/divisions'
import { useAuth } from '../context/useAuth'
import { canAccessDivision } from '../utils/access'
import { LayersIcon } from './ui/Icons'

export default function DivisionRoute() {
  const { user } = useAuth()
  const { slug } = useParams()
  const division = getDivision(slug)

  if (!division) {
    return <section className="mx-auto max-w-2xl rounded-2xl border border-line bg-page p-8 text-center">
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-spec"><LayersIcon className="h-6 w-6" /></span>
      <h1 className="mt-4 text-2xl font-semibold text-ink">Division not found</h1>
      <p className="mt-2 text-sm text-mute">The requested division does not exist.</p>
      <Link to="/my-division" className="mt-6 inline-flex rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark">Return to My Division</Link>
    </section>
  }

  if (!canAccessDivision(user, division.slug)) {
    return <section className="mx-auto max-w-2xl rounded-2xl border border-line bg-page p-8 text-center">
      <h1 className="text-2xl font-semibold text-ink">Division access unavailable</h1>
      <p className="mt-2 text-sm text-mute">You can only access your assigned division.</p>
      <Link to="/my-division" className="mt-6 inline-flex rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark">Return to My Division</Link>
    </section>
  }

  return <Outlet />
}
