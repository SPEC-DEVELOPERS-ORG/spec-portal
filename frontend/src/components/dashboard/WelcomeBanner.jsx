export default function WelcomeBanner({ memberName, division }) {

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
          </div>

          <h1 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
            Welcome back, {memberName}
          </h1>
          <p className="mt-2 text-sm text-white/85 sm:text-base">
            Your division workspace, learning resources, and team information.
          </p>
        </div>

      </div>
    </section>
  )
}
