// Preview-only records. Member identity and announcement management remain backend-owned.
export const announcementSamples = [
  {
    id: 'sample-club-2026-12', audience: 'club', priority: 'important', category: 'Club update',
    title: 'Winter showcase submissions open',
    message: 'Teams can submit a project summary and demo link for the winter showcase review. Share one entry per project by January 18.',
    author: 'SPEC Club', publishedAt: '2026-12-15',
  },
  {
    id: 'sample-development-2026-12', audience: 'development', priority: 'normal', category: 'Development',
    title: 'Development sprint planning',
    message: 'Bring your current issue list and a short update on what you want to complete during the next build sprint.',
    author: 'Development Division', publishedAt: '2026-12-20',
  },
  {
    id: 'sample-competitive-2026-12', audience: 'competitive', priority: 'normal', category: 'Competitive',
    title: 'Practice set posted for the next session',
    message: 'The next practice will focus on two pointers, prefix sums, and explaining complexity trade-offs.',
    author: 'Competitive Division', publishedAt: '2026-12-18',
  },
  {
    id: 'sample-capacity-2026-12', audience: 'capacity-development', priority: 'normal', category: 'Capacity Building',
    title: 'Peer mentoring check-in schedule',
    message: 'Small-group check-ins are planned for the first week of January. Bring one learning goal and one question for your mentor.',
    author: 'Capacity Building Division', publishedAt: '2026-12-21',
  },
]

export function getAnnouncementSamples(divisionSlug) {
  return announcementSamples.filter((item) => item.audience === 'club' || item.audience === divisionSlug)
}
