const API_BASE = '/api'

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })
  } catch {
    throw new Error('The portal backend is unavailable. Please try again later.')
  }

  if (!response.ok) {
    const detail = await response.json().catch(() => null)
    throw new Error(detail?.message || `Request failed (${response.status}).`)
  }
  if (response.status === 204) return null
  return response.json()
}

export const portalApi = {
  getEvents: () => request('/events'),
  getShowcaseProjects: () => request('/projects'),
  getAnnouncements: (division) => request(`/announcements?division=${encodeURIComponent(division || '')}`),
  getMemberActivity: () => request('/members/me/activity'),
  registerForEvent: (eventId) => request(`/events/${encodeURIComponent(eventId)}/registrations`, {
    method: 'POST',
  }),
  cancelEventRegistration: (eventId) => request(`/events/${encodeURIComponent(eventId)}/registrations/me`, {
    method: 'DELETE',
  }),
}
