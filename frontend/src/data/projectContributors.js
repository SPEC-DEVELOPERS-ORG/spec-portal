import { getDivisionTeammates } from './divisionDetailsDemo'

const cleanName = (name) => String(name || '').replace(/^Sample\s+/i, '').trim()

export function resolveProjectContributors(project) {
  const teammates = getDivisionTeammates(project?.division) || []
  return (Array.isArray(project?.contributors) ? project.contributors : []).map((contributor) => {
    if (contributor.name) return { ...contributor, name: cleanName(contributor.name) }
    const member = teammates.find((teammate) => teammate.id === contributor.memberId)
    return member ? { ...contributor, name: cleanName(member.name), avatarUrl: member.avatarUrl } : null
  }).filter(Boolean)
}
