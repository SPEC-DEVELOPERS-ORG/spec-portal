import Avatar from '../ui/Avatar'

export default function ProfileHeader({
  user,
  division,
  displayEmail,
  isEditing,
  onStartEdit,
}) {
  const roleLabel = user?.role
    ? user.role === 'admin'
      ? 'Administrator'
      : user.role[0].toUpperCase() + user.role.slice(1)
    : 'Member'

  return (
    <section className="relative overflow-hidden rounded-2xl bg-spec p-6 text-white sm:p-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 right-16 h-32 w-32 rotate-12 border border-white/15"
      />

      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar
            name={user?.name}
            src={user?.avatarUrl}
            size="xl"
            className="ring-4 ring-white/25"
          />

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                {division ? `${division.icon} ${division.name} Division` : 'Division not assigned'}
              </span>
              <span className="rounded-full border border-white/25 px-3 py-1 capitalize">
                {roleLabel}
              </span>
            </div>

            <h1 className="mt-2.5 truncate text-2xl font-semibold leading-tight sm:text-3xl">
              {user?.name || 'Member'}
            </h1>
            {displayEmail && (
              <p className="mt-1 truncate text-sm text-white/85">
                {displayEmail}
              </p>
            )}
          </div>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={onStartEdit}
            className="inline-flex flex-none cursor-pointer items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:-translate-y-0.5"
          >
            Edit Profile
          </button>
        )}
      </div>
    </section>
  )
}
