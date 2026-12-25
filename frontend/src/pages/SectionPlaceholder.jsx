import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../components/ui/Icons'

export default function SectionPlaceholder({ title, description }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-page p-8 text-center">
      <span className="inline-block rounded-full bg-tint px-3 py-1 text-xs font-semibold text-spec">
        Coming next
      </span>
      <h1 className="mt-4 text-2xl font-semibold text-ink sm:text-3xl">{title}</h1>
      <p className="mt-2 text-sm text-mute sm:text-base">{description}</p>
      <div className="mt-6 flex justify-center">
        <Link
          to="/my-division"
          className="inline-flex items-center gap-2 rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark"
        >
          <span>Back to My Division</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
