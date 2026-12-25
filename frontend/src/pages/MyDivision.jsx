import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { divisions } from '../data/divisions'
import { getUserDivision, isAdmin } from '../utils/access'
import AccessPending from '../components/AccessPending'
import DivisionDetails from './DivisionDetails'

export default function MyDivision() {
  const { user } = useAuth()
  const assignedDivision = getUserDivision(user)

  if (!isAdmin(user)) {
    if (assignedDivision) return <DivisionDetails divisionSlug={assignedDivision.slug} />
    return <AccessPending user={user} />
  }

  return <section className="space-y-6">
    <header>
      <h1 className="text-2xl font-semibold text-ink sm:text-3xl">Choose a division</h1>
      <p className="mt-2 text-sm text-mute">Select a division to view its member pages.</p>
    </header>
    <div className="grid gap-4 md:grid-cols-3">
      {divisions.map((division) => <Link key={division.slug} to={`/divisions/${division.slug}`} className="rounded-2xl border border-line bg-page p-5 transition hover:border-spec">
        <span className="text-2xl" aria-hidden="true">{division.icon}</span>
        <h2 className="mt-3 text-lg font-semibold text-ink">{division.name}</h2>
        <p className="mt-2 text-sm text-mute">{division.blurb}</p>
        <span className="mt-4 inline-block text-sm font-semibold text-spec">View division</span>
      </Link>)}
    </div>
  </section>
}
