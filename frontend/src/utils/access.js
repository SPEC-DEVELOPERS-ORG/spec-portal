import { getDivision } from '../data/divisions'

export function isAdmin(user) {
  return user?.role === 'admin'
}

// Returns the member's assigned division, or null when unassigned/invalid.
// Never defaults to a hardcoded division.
export function getUserDivision(user) {
  return getDivision(user?.division) || null
}

// Admins are not tied to a division. Regular members need both approval and
// a valid assigned division before entering the authenticated member area.
export function canAccessMemberArea(user) {
  if (!user) return false
  if (isAdmin(user)) return true
  return user.membershipStatus === 'approved' && Boolean(getUserDivision(user))
}

export function canAccessDivision(user, slug) {
  const target = getDivision(slug)
  if (!target || !canAccessMemberArea(user)) return false
  if (isAdmin(user)) return true
  const assigned = getUserDivision(user)
  return Boolean(assigned && assigned.slug === target.slug)
}
