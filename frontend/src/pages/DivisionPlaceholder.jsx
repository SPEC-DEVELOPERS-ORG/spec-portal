import { Link, useParams } from 'react-router-dom'
import { getDivision } from '../data/divisions'

// TEMPORARY page so the login redirect has somewhere to land.
// Person B replaces this with the real division page (roadmap, resources, events, teammates).
export default function DivisionPlaceholder() {
  const { slug } = useParams()
  const division = getDivision(slug)

  if (!division) {
    return (
      <div>
        <h1 className="text-2xl font-semibold">Division not found</h1>
        <Link to="/login" className="mt-3 inline-block text-spec underline">Back to sign in</Link>
      </div>
    )
  }

  return (
    <div>
      <div className="text-4xl" aria-hidden="true">{division.icon}</div>
      <h1 className="mt-2 text-3xl font-semibold">{division.name} division</h1>
      <p className="mt-2 text-mute">{division.blurb}</p>
      <p className="mt-6 text-sm text-mute">Placeholder page. The full division page is coming from Person B.</p>
    </div>
  )
}
