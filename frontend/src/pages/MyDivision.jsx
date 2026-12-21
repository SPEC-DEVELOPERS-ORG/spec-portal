import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getDivision } from '../data/divisions'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LayersIcon,
  ShowcaseIcon,
} from '../components/ui/Icons'

export default function MyDivision() {
  const { user } = useAuth()
  const division = getDivision(user?.division)

  // Unassigned member state — never fall back to a hardcoded division.
  if (!division) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <header>
          <h1 className="text-2xl font-semibold text-ink sm:text-3xl">
            My Division
          </h1>
          <p className="mt-1 text-sm text-mute sm:text-base">
            Your assigned SPEC division workspace.
          </p>
        </header>

        <section
          aria-live="polite"
          className="rounded-2xl border border-line bg-page p-8 text-center"
        >
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tint text-spec">
            <LayersIcon className="h-6 w-6" />
          </span>

          <h2 className="mt-4 text-xl font-semibold text-ink">
            You haven&apos;t been assigned to a division yet.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-mute">
            Once an administrator assigns your division, its overview, roadmap,
            resources, events, and teammates will appear here.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/home"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-tint px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-spec"
            >
              Back to Dashboard
            </Link>
            <Link
              to="/showcase"
              className="inline-flex items-center gap-2 rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark"
            >
              <ShowcaseIcon className="h-4 w-4" />
              <span>Explore Showcase</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const detailsPath = `/divisions/${division.slug}`

  return (
    <div className="space-y-6">
      {/* Assigned division header */}
      <section className="relative overflow-hidden rounded-2xl bg-spec p-6 text-white sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/15"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 right-16 h-32 w-32 rotate-12 border border-white/15"
        />

        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              My Division
            </span>

            <div className="mt-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-white/15 text-2xl backdrop-blur-sm"
              >
                {division.icon}
              </span>
              <h1 className="text-2xl font-semibold leading-tight sm:text-3xl">
                {division.name} Division
              </h1>
            </div>

            <p className="mt-3 text-sm text-white/90 sm:text-base">
              {division.blurb}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to={detailsPath}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:-translate-y-0.5"
            >
              <span>Open division details</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main objectives and focus areas */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-line bg-page p-5 sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-ink">Main Objectives</h2>
          <p className="mt-1 text-sm text-mute">
            What the {division.name} division works toward together.
          </p>

          <ul className="mt-4 space-y-3">
            {division.objectives.map((objective) => (
              <li
                key={objective}
                className="flex items-start gap-3 rounded-xl border border-line bg-tint/60 p-3.5 text-sm text-ink"
              >
                <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-none text-spec" />
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-ink">Focus Areas</h2>
          <p className="mt-1 text-sm text-mute">
            Core topics covered in your division.
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {division.focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-line bg-tint px-3.5 py-1.5 text-sm font-medium text-ink"
              >
                {area}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Activities overview */}
      <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <h2 className="text-lg font-semibold text-ink">
              Activities Overview
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-mute">
              {division.activitiesOverview}
            </p>
          </div>
          <Link
            to={detailsPath}
            className="inline-flex items-center gap-1 text-sm font-medium text-spec hover:underline"
          >
            <span>Go to division workspace</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {division.activities.map((activity) => (
            <article
              key={activity.title}
              className="rounded-xl border border-line bg-tint/50 p-4"
            >
              <h3 className="text-sm font-semibold text-ink">
                {activity.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-mute">
                {activity.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Common Showcase pointer (accessible to all authenticated members) */}
      <section className="flex flex-col gap-4 rounded-2xl border border-line bg-tint p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-page text-spec border border-line">
            <ShowcaseIcon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-ink sm:text-base">
              Looking for projects from across SPEC?
            </h2>
            <p className="mt-0.5 text-xs text-mute sm:text-sm">
              The Showcase is shared across all divisions and open to every authenticated member.
            </p>
          </div>
        </div>

        <Link
          to="/showcase"
          className="inline-flex flex-none items-center justify-center gap-1.5 rounded-xl border border-line bg-page px-4 py-2 text-sm font-semibold text-ink transition hover:border-spec hover:text-spec"
        >
          <span>Open Showcase</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </section>
    </div>
  )
}
