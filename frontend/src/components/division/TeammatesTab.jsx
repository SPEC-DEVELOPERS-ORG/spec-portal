import { useEffect, useMemo, useRef, useState } from 'react'
import Avatar from '../ui/Avatar'
import { CloseIcon, ExternalLinkIcon } from '../ui/Icons'

function asList(value) {
  if (Array.isArray(value)) return value.filter(Boolean)
  return typeof value === 'string' && value.trim() ? [value.trim()] : []
}

function getMemberDisplayName(member) {
  return String(member.name || 'Member').replace(/^sample\s+/i, '')
}

function getProfileLinks(member) {
  const sources = {
    GitHub: member.links?.github || member.github,
    LinkedIn: member.links?.linkedin || member.linkedin,
    Portfolio: member.links?.portfolio || member.portfolio,
    Website: member.links?.website || member.website,
  }

  return Object.entries(sources).filter(([, value]) => {
    if (typeof value !== 'string') return false
    try {
      const url = new URL(value)
      return url.protocol === 'https:' || url.protocol === 'http:'
    } catch {
      return false
    }
  })
}

function ProfileDetails({ member, onClose }) {
  const closeButtonRef = useRef(null)
  const skills = asList(member.skills)
  const interests = asList(member.interests)
  const projects = asList(member.projects || member.contributions || member.currentProject)
  const links = getProfileLinks(member)

  useEffect(() => {
    closeButtonRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="teammate-profile-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px]"
    >
      <section
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-line bg-page p-5 text-ink shadow-xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar name={getMemberDisplayName(member)} src={member.avatarUrl} size="lg" />
            <div className="min-w-0">
              <h2 id="teammate-profile-title" className="truncate text-xl font-semibold">{getMemberDisplayName(member)}</h2>
              {member.role && <p className="mt-1 text-sm text-mute">{member.role}</p>}
            </div>
          </div>
          <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close teammate profile" className="inline-flex h-9 w-9 flex-none cursor-pointer items-center justify-center rounded-xl text-mute hover:bg-tint hover:text-ink">
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {member.bio && <p className="mt-5 text-sm leading-relaxed text-mute">{member.bio}</p>}
        {member.year && <p className="mt-4 text-sm text-mute">{member.year}</p>}

        {skills.length > 0 && (
          <ProfileTagList title="Skills" values={skills} />
        )}
        {interests.length > 0 && (
          <ProfileTagList title="Interests" values={interests} />
        )}
        {projects.length > 0 && (
          <section className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-mute">Projects and contributions</h3>
            <ul className="mt-2 space-y-2 text-sm text-ink">
              {projects.map((project, index) => (
                <li key={`${project}-${index}`} className="rounded-xl border border-line bg-tint/50 px-3 py-2">
                  {typeof project === 'string' ? project : project.title || project.name}
                </li>
              ))}
            </ul>
          </section>
        )}
        {links.length > 0 && (
          <section className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-mute">Links</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {links.map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-page px-3 py-2 text-sm font-semibold text-spec hover:border-spec">
                    {label}<ExternalLinkIcon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </section>
    </div>
  )
}

function ProfileTagList({ title, values }) {
  return (
    <section className="mt-5">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-mute">{title}</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {values.map((value) => (
          <li key={value} className="rounded-full border border-line bg-tint px-3 py-1.5 text-xs font-medium text-ink">{value}</li>
        ))}
      </ul>
    </section>
  )
}

export default function TeammatesTab({ teammates = [], divisionName }) {
  const listedTeammates = teammates
  const [roleFilter, setRoleFilter] = useState('All')
  const [skillFilter, setSkillFilter] = useState('All')
  const [selectedMember, setSelectedMember] = useState(null)
  const profileTriggerRef = useRef(null)

  const roles = useMemo(
    () => [...new Set(listedTeammates.map((member) => member.role).filter(Boolean))].sort(),
    [listedTeammates]
  )
  const skills = useMemo(
    () => [...new Set(listedTeammates.flatMap((member) => asList(member.skills)))].sort(),
    [listedTeammates]
  )
  const filteredTeammates = listedTeammates.filter((member) =>
    (roleFilter === 'All' || member.role === roleFilter) &&
    (skillFilter === 'All' || asList(member.skills).includes(skillFilter))
  )

  const closeProfile = () => {
    setSelectedMember(null)
    profileTriggerRef.current?.focus()
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">Teammates</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mute sm:text-base">
          Meet members of the {divisionName} division and explore their available profile details.
        </p>
      </header>

      {listedTeammates.length > 0 && (roles.length > 1 || skills.length > 1) && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {roles.length > 1 && (
            <label className="flex items-center gap-2 text-sm text-mute">
              Role
              <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)} className="rounded-lg border border-line bg-page px-3 py-2 text-sm text-ink outline-none focus:border-spec">
                <option>All</option>
                {roles.map((role) => <option key={role}>{role}</option>)}
              </select>
            </label>
          )}
          {skills.length > 1 && (
            <label className="flex items-center gap-2 text-sm text-mute">
              Skill
              <select value={skillFilter} onChange={(event) => setSkillFilter(event.target.value)} className="rounded-lg border border-line bg-page px-3 py-2 text-sm text-ink outline-none focus:border-spec">
                <option>All</option>
                {skills.map((skill) => <option key={skill}>{skill}</option>)}
              </select>
            </label>
          )}
          {(roleFilter !== 'All' || skillFilter !== 'All') && (
            <button type="button" onClick={() => { setRoleFilter('All'); setSkillFilter('All') }} className="w-fit cursor-pointer text-sm font-semibold text-spec hover:underline">
              Show all teammates
            </button>
          )}
        </div>
      )}

      {filteredTeammates.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line bg-tint/50 p-8 text-center">
          <p className="text-sm text-mute">
            {listedTeammates.length === 0
              ? `No member profiles are available for ${divisionName} Division yet.`
              : 'No teammates match the selected filters.'}
          </p>
        </section>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTeammates.map((member) => (
            <li key={member.id}>
              <button
                ref={(element) => {
                  if (selectedMember?.id === member.id) profileTriggerRef.current = element
                }}
                type="button"
                onClick={(event) => {
                  profileTriggerRef.current = event.currentTarget
                  setSelectedMember(member)
                }}
                className="flex h-full w-full flex-col rounded-2xl border border-line bg-page p-5 text-left transition hover:border-spec hover:shadow-sm focus-visible:outline-2 focus-visible:outline-spec"
              >
                <span className="flex items-center gap-3">
                  <Avatar name={getMemberDisplayName(member)} src={member.avatarUrl} size="md" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-ink">{getMemberDisplayName(member)}</span>
                    {member.role && <span className="mt-0.5 block text-xs text-mute">{member.role}</span>}
                  </span>
                </span>
                {member.year && <span className="mt-3 text-xs text-mute">{member.year}</span>}
                {asList(member.skills).length > 0 && (
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {asList(member.skills).map((skill) => (
                      <span key={skill} className="rounded-full border border-line bg-tint px-2.5 py-1 text-[11px] font-medium text-ink">{skill}</span>
                    ))}
                  </span>
                )}
                {member.bio && <span className="mt-3 line-clamp-3 text-sm leading-relaxed text-mute">{member.bio}</span>}
                <span className="mt-auto pt-4 text-sm font-semibold text-spec">View profile</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {selectedMember && <ProfileDetails member={selectedMember} onClose={closeProfile} />}
    </div>
  )
}
