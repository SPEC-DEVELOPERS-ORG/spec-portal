// Preview-only member activity. These records are never merged with API data.
const DIVISION_SAMPLES = {
  development: [
    { id: 'sample-dev-project', title: 'Course resource card accessibility review', description: 'Reviewed resource card layout and documented accessibility improvements for the team.', category: 'Project contributions', date: '2026-11-18', relatedRecordType: 'project', relatedRecordId: 'pr-1', status: 'Verified' },
    { id: 'sample-dev-roadmap', title: 'Responsive layout learning milestone', description: 'Completed the responsive layout milestone and reviewed mobile breakpoints.', category: 'Roadmap milestones', date: '2026-11-12', relatedRecordType: 'roadmap', relatedRecordId: 'development-1-2', status: 'Verified' },
    { id: 'sample-dev-event', title: 'Design tokens session participation', description: 'Attended the session and submitted a short follow-up note for review.', category: 'Event participation', date: '2026-12-05', relatedRecordType: 'event', relatedRecordId: 'dev-e4', status: 'Pending review' },
    { id: 'sample-dev-team', title: 'Portal component review', description: 'Paired with a project team to review reusable event card components.', category: 'Team activities', date: '2026-11-04', relatedItem: 'SPEC Club Portal', status: 'Unverified' },
  ],
  competitive: [
    { id: 'sample-cp-project', title: 'Practice set editorial notes', description: 'Prepared concise solution notes and edge cases for the team practice set.', category: 'Project contributions', date: '2026-11-18', relatedRecordType: 'project', relatedRecordId: 'pr-2', status: 'Verified' },
    { id: 'sample-cp-roadmap', title: 'Language fundamentals milestone', description: 'Completed the fast I/O and core syntax milestone in the division learning plan.', category: 'Roadmap milestones', date: '2026-11-12', relatedRecordType: 'roadmap', relatedRecordId: 'competitive-1-1', status: 'Verified' },
    { id: 'sample-cp-event', title: 'Contest upsolving participation', description: 'Joined the post-contest review and submitted a solution explanation for review.', category: 'Event participation', date: '2026-12-12', relatedRecordType: 'event', relatedRecordId: 'cp-e4', status: 'Pending review' },
    { id: 'sample-cp-team', title: 'Mock contest problem review', description: 'Worked with a practice group to compare approaches and test edge cases.', category: 'Team activities', date: '2026-11-04', relatedItem: 'Competitive practice group', status: 'Unverified' },
  ],
  'capacity-development': [
    { id: 'sample-cb-project', title: 'Workshop check-in guide review', description: 'Reviewed a volunteer checklist and suggested clearer attendee instructions.', category: 'Project contributions', date: '2026-11-18', relatedRecordType: 'project', relatedRecordId: 'pr-3', status: 'Verified' },
    { id: 'sample-cb-roadmap', title: 'Developer setup milestone', description: 'Completed the CLI basics and clean project setup milestone.', category: 'Roadmap milestones', date: '2026-11-12', relatedRecordType: 'roadmap', relatedRecordId: 'capacity-development-1-1', status: 'Verified' },
    { id: 'sample-cb-event', title: 'Onboarding workshop participation', description: 'Attended the developer environment session and shared a follow-up checklist.', category: 'Event participation', date: '2026-12-03', relatedRecordType: 'event', relatedRecordId: 'cb-e4', status: 'Pending review' },
    { id: 'sample-cb-team', title: 'Peer mentoring session support', description: 'Helped organize the discussion prompts and recap for a small-group check-in.', category: 'Team activities', date: '2026-11-04', relatedItem: 'Peer mentoring team', status: 'Unverified' },
  ],
}

const ACHIEVEMENT_TEMPLATES = [
  { id: 'first-project', name: 'First Project', icon: 'project', description: 'Recognizes a member’s first verified project contribution.', requirement: 'Complete and verify a contribution to a club project.' },
  { id: 'active-participant', name: 'Active Participant', icon: 'participant', description: 'Recognizes consistent verified participation in club activities.', requirement: 'Have three verified participation records across club activities.' },
  { id: 'learning-milestone', name: 'Learning Milestone', icon: 'learning', description: 'Recognizes verified progress through a division learning roadmap.', requirement: 'Complete and verify a roadmap milestone.' },
  { id: 'team-contributor', name: 'Team Contributor', icon: 'team', description: 'Recognizes a verified contribution completed with a club team.', requirement: 'Complete a contribution with a team and have it verified.' },
  { id: 'project-creator', name: 'Project Creator', icon: 'creator', description: 'Recognizes creation of a club project recorded by the club.', requirement: 'Create a club project that is recorded and verified.' },
]

export function getMemberActivitySamples(divisionSlug) {
  const contributions = DIVISION_SAMPLES[divisionSlug] || DIVISION_SAMPLES.development
  const project = contributions.find((item) => item.category === 'Project contributions')
  const milestone = contributions.find((item) => item.category === 'Roadmap milestones')
  const achievements = ACHIEVEMENT_TEMPLATES.map((item) => {
    if (item.id === 'first-project') return { ...item, status: 'earned', awardedAt: project.date, progress: { current: 1, target: 1, label: 'Verified project contributions' } }
    if (item.id === 'learning-milestone') return { ...item, status: 'earned', awardedAt: milestone.date, progress: { current: 1, target: 1, label: 'Verified roadmap milestones' } }
    if (item.id === 'active-participant') return { ...item, status: 'not-earned', progress: { current: 0, target: 3, label: 'Verified participation records' } }
    return { ...item, status: 'not-earned' }
  })
  return { contributions, achievements }
}
