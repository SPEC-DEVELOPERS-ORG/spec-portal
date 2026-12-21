import Avatar from '../ui/Avatar'

const ROLE_STYLES = {
  'Division Lead': 'bg-spec text-white',
  Mentor: 'bg-spec/12 text-spec',
  Member: 'border border-line bg-tint text-mute',
}

export default function TeammatesTab({ teammates, divisionName }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-ink">
            {divisionName} Teammates
          </h2>
          <p className="mt-0.5 text-xs text-mute">
            Members assigned to the {divisionName} division.
          </p>
        </div>
      </div>

      {teammates.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line bg-tint/50 p-8 text-center">
          <p className="text-sm text-mute">No teammates listed yet.</p>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teammates.map((member) => {
            const roleClass = ROLE_STYLES[member.role] || ROLE_STYLES.Member
            return (
              <article
                key={member.id}
                className="flex flex-col rounded-2xl border border-line bg-page p-5 transition hover:border-spec"
              >
                <div className="flex items-center gap-3.5">
                  <Avatar
                    name={member.name}
                    src={member.avatarUrl}
                    size="md"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="text-xs text-mute">{member.year}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${roleClass}`}
                  >
                    {member.role}
                  </span>
                </div>

                {member.skills?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-line bg-tint px-2.5 py-0.5 text-[11px] font-medium text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
