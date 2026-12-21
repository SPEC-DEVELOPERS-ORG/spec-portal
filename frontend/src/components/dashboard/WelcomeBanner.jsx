import { Link } from 'react-router-dom'
import { ArrowRightIcon, LayersIcon } from '../ui/Icons'

export default function WelcomeBanner({ memberName, division, role }) {
  const divisionPath = division ? `/divisions/${division.slug}` : '/divisions/development'

  return (
    <section className="relative overflow-hidden rounded-2xl bg-spec p-6 text-white sm:p-8">
      {/* Subtle geometric accent matching the Welcome Page language */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 right-16 h-32 w-32 border border-white/15 rotate-12"
      />

      <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
              {division ? `${division.icon} ${division.name} Division` : 'SPEC Member'}
            </span>
            <span className="rounded-full border border-white/25 px-3 py-1 capitalize">
              {role === 'admin' ? 'Administrator' : 'Approved member'}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
            Welcome back, {memberName}
          </h1>
          <p className="mt-2 text-sm text-white/85 sm:text-base">
            Your starting point for division learning, upcoming club events, and member projects.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to={divisionPath}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:-translate-y-0.5"
          >
            <LayersIcon className="h-4 w-4" />
            <span>Open My Division</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            to="/profile"
            className="inline-flex items-center rounded-xl border border-white/40 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            View Profile
          </Link>
        </div>
      </div>
    </section>
  )
}
