export function isValidProjectUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

export function filterShowcaseProjects(projects, division = 'all') {
  return (Array.isArray(projects) ? projects : []).filter((project) => {
    const divisionMatches = division === 'all' || project.division === division
    return divisionMatches && String(project.status || '').toLowerCase() === 'completed'
  })
}
