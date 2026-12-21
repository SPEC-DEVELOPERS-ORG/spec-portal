// Clearly marked frontend demo/preview data for the Member Dashboard prototype.
// Do NOT treat these values as live backend records. They will be replaced by the
// shared backend API once backend integration begins.

export const demoShowcaseProjects = [
  {
    id: 'pr-1',
    title: 'JU Course Hub',
    status: 'Completed',
    division: 'development',
    summary: 'Student-built index for organizing past handouts, syllabi, and study references across departments.',
    technologies: ['React', 'Tailwind CSS', 'PostgreSQL'],
    icon: '📚',
    tone: 0,
  },
  {
    id: 'pr-2',
    title: 'SPEC Contest Tracker',
    status: 'Ongoing',
    division: 'competitive',
    summary: 'Looking for frontend contributors to display weekly practice schedules and editorial notes.',
    technologies: ['JavaScript', 'Node.js', 'REST API'],
    icon: '🏆',
    tone: 2,
  },
  {
    id: 'pr-3',
    title: 'Campus Event Check-in Companion',
    status: 'Ongoing',
    division: 'capacity-development',
    summary: 'Lightweight planning guide and volunteer checklist tool supporting club workshops and onboarding.',
    technologies: ['React', 'Vite', 'Docs'],
    icon: '🚀',
    tone: 1,
  },
]

export const demoNotifications = [
  {
    id: 'n-1',
    title: 'Reminder: Weekly practice session',
    description: 'Check the Events page for upcoming workshop details.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'n-2',
    title: 'Showcase preview added',
    description: 'Explore ongoing projects seeking contributors.',
    time: '1d ago',
    read: false,
  },
  {
    id: 'n-3',
    title: 'Welcome to SPEC Club Portal',
    description: 'Explore your division dashboard and upcoming events.',
    time: '3d ago',
    read: true,
  },
]
