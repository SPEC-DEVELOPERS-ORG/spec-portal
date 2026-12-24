import { getDivision } from './divisions'
import { getUserDivision, isAdmin } from '../utils/access'

// Clearly labeled frontend demo/preview events data.
// No backend API exists yet; each event is strictly owned by one division slug.
export const demoEvents = [
  // Development Division
  {
    id: 'dev-e1',
    division: 'development',
    title: 'Frontend Component Architecture Session',
    description: 'Live collaborative build reviewing reusable React components and responsive layouts.',
    details: 'Bring your laptop with the project repo cloned. We will refactor UI patterns, review Tailwind v4 theme token usage, and walk through accessibility checks together.',
    date: '2026-12-19',
    time: '3:00 PM – 5:00 PM',
    location: 'Engineering Block, Room 304',
    meetingLink: null,
    category: 'Workshop',
    status: 'Ongoing',
    agenda: [
      'Component boundary review and reuse patterns',
      'Light/dark theme consistency check',
      'Live pair debugging Q&A',
    ],
  },
  {
    id: 'dev-e2',
    division: 'development',
    title: 'React Architecture & Clean Components Workshop',
    description: 'Hands-on session covering component composition, routing patterns, and state separation.',
    details: 'Follow-up workshop focusing on scalable folder structure, custom hooks, and preparing clean frontend contracts for future backend integration.',
    date: '2026-12-27',
    time: '2:00 PM – 4:00 PM',
    location: 'Engineering Block, Room 304',
    meetingLink: null,
    category: 'Workshop',
    status: 'Upcoming',
    agenda: [
      'Designing reusable feature components',
      'Client-side routing and guard patterns',
      'Handling loading, empty, and error states',
    ],
  },
  {
    id: 'dev-e3',
    division: 'development',
    title: 'Peer Code Review & Git PR Clinic',
    description: 'Interactive review of real team pull requests and constructive engineering feedback.',
    details: 'Practice writing crisp PR descriptions, spotting common React bugs early, and resolving merge conflicts calmly in team repositories.',
    date: '2027-01-08',
    time: '3:00 PM – 4:30 PM',
    location: 'Online (meeting link shared before session)',
    meetingLink: null,
    category: 'Clinic',
    status: 'Upcoming',
    agenda: [
      'Pull request checklist walkthrough',
      'Live code review feedback exercise',
      'Branching and commit hygiene tips',
    ],
  },
  {
    id: 'dev-e4',
    division: 'development',
    title: 'Tailwind v4 Design Tokens Session',
    description: 'Aligned project theme tokens, dark mode support, and spacing consistency across views.',
    details: 'Completed workshop establishing the shared CSS custom properties and responsive spacing patterns used across the SPEC Club Portal.',
    date: '2026-12-05',
    time: '2:00 PM – 4:00 PM',
    location: 'Engineering Block, Room 304',
    meetingLink: null,
    category: 'Workshop',
    status: 'Completed',
    agenda: [
      'CSS variables and @theme configuration',
      'Dark mode class strategy review',
    ],
  },
  {
    id: 'dev-e5',
    division: 'development',
    title: 'Intro to Modern JavaScript & ES Modules',
    description: 'Refresher on destructuring, array helpers, async/await, and modular project imports.',
    details: 'Completed onboarding session preparing newer Development members for React and Vite workflows.',
    date: '2026-11-21',
    time: '2:00 PM – 4:00 PM',
    location: 'CS Lab 1',
    meetingLink: null,
    category: 'Training',
    status: 'Completed',
    agenda: [
      'ES6+ syntax essentials',
      'Async patterns and error handling',
    ],
  },

  // Competitive Division
  {
    id: 'cp-e1',
    division: 'competitive',
    title: 'Weekend Two-Pointers & Prefix Sums Drill',
    description: 'Live guided problem-solving session working through curated Div. 3 & Div. 2 tasks.',
    details: 'Members work independently for the first hour, followed by group walkthroughs comparing alternative solutions and complexity proofs.',
    date: '2026-12-19',
    time: '9:00 AM – 12:00 PM',
    location: 'CS Lab 2',
    meetingLink: null,
    category: 'Practice',
    status: 'Ongoing',
    agenda: [
      'Warmup set (2 problems)',
      'Core sliding window & prefix sum problems',
      'Complexity discussion and edge cases',
    ],
  },
  {
    id: 'cp-e2',
    division: 'competitive',
    title: 'Problem Solving Practice Contest #4',
    description: 'Three-hour individual and pair practice round focusing on greedy algorithms and prefix sums.',
    details: 'Simulates real contest pacing with immediate post-contest upsolving guidance. Bring your preferred C++ or Python environment.',
    date: '2027-01-10',
    time: '9:00 AM – 12:00 PM',
    location: 'CS Lab 2',
    meetingLink: null,
    category: 'Contest',
    status: 'Upcoming',
    agenda: [
      'Contest briefing and rules (15 min)',
      'Timed contest round (2 hr 15 min)',
      'Quick editorial overview (30 min)',
    ],
  },
  {
    id: 'cp-e3',
    division: 'competitive',
    title: 'Graph Traversal Editorial Walkthrough',
    description: 'Review BFS, DFS, connected components, and common grid-based contest problems.',
    details: 'Step-by-step visualization of graph representations and common pitfalls like visited-state timing and queue overflow.',
    date: '2027-01-17',
    time: '2:00 PM – 3:30 PM',
    location: 'Engineering Block, Room 210',
    meetingLink: null,
    category: 'Talk',
    status: 'Upcoming',
    agenda: [
      'Adjacency lists vs grid traversal',
      'Shortest path with BFS',
      'Recommended CSES follow-up tasks',
    ],
  },
  {
    id: 'cp-e4',
    division: 'competitive',
    title: 'Practice Contest #3 & Upsolving',
    description: 'Completed contest reviewing binary search on answer and implementation accuracy.',
    details: 'Reviewed solutions for 5 contest problems with emphasis on boundary checking and integer overflow prevention.',
    date: '2026-12-12',
    time: '9:00 AM – 12:00 PM',
    location: 'CS Lab 2',
    meetingLink: null,
    category: 'Contest',
    status: 'Completed',
    agenda: [
      'Timed round recap',
      'Binary search template walkthrough',
    ],
  },
  {
    id: 'cp-e5',
    division: 'competitive',
    title: 'Time Complexity & Fast I/O Orientation',
    description: 'Foundational session on Big-O constraints, recursion depth, and input optimization.',
    details: 'Completed orientation helping first-year contest participants avoid TLE and runtime errors.',
    date: '2026-11-28',
    time: '10:00 AM – 12:00 PM',
    location: 'CS Lab 2',
    meetingLink: null,
    category: 'Training',
    status: 'Completed',
    agenda: [
      'Reading constraints before coding',
      'Fast I/O setup in C++ and Python',
    ],
  },

  // Capacity Building Division
  {
    id: 'cb-e1',
    division: 'capacity-development',
    title: 'Peer Mentoring & Study Check-in',
    description: 'Open small-group mentoring session tracking weekly learning goals and blockers.',
    details: 'Mentors and members review study habits, resource picks, and collaboration challenges in a supportive small-group format.',
    date: '2026-12-19',
    time: '4:00 PM – 5:30 PM',
    location: 'Seminar Room B',
    meetingLink: null,
    category: 'Mentoring',
    status: 'Ongoing',
    agenda: [
      'Weekly progress reflection',
      'Resource & study plan pairing',
      'Setting next week milestones',
    ],
  },
  {
    id: 'cb-e2',
    division: 'capacity-development',
    title: 'Git, GitHub & Technical Communication Lab',
    description: 'Guided lab practicing collaborative commits, README writing, and issue reporting.',
    details: 'Hands-on session for building clean project documentation and working smoothly with teammates across shared repositories.',
    date: '2027-01-14',
    time: '2:30 PM – 4:30 PM',
    location: 'Innovation Hub',
    meetingLink: null,
    category: 'Training',
    status: 'Upcoming',
    agenda: [
      'Writing effective README files',
      'Structuring bug reports and tasks',
      'Git collaboration mini-exercise',
    ],
  },
  {
    id: 'cb-e3',
    division: 'capacity-development',
    title: 'Presentation & Technical Demo Lab',
    description: 'Practice explaining technical ideas and project demos clearly within 5 minutes.',
    details: 'Members receive friendly peer feedback on pacing, slide clarity, and handling audience questions.',
    date: '2027-01-21',
    time: '4:00 PM – 5:30 PM',
    location: 'Seminar Room B',
    meetingLink: null,
    category: 'Workshop',
    status: 'Upcoming',
    agenda: [
      'Structuring a short technical demo',
      'Practice lightning presentations',
      'Constructive peer feedback',
    ],
  },
  {
    id: 'cb-e4',
    division: 'capacity-development',
    title: 'Developer Environment Onboarding Workshop',
    description: 'Completed orientation covering terminal basics, editor setup, and club workflow.',
    details: 'Walked new members through setting up VS Code, Git, and healthy daily learning routines.',
    date: '2026-12-03',
    time: '2:00 PM – 4:00 PM',
    location: 'Seminar Room A',
    meetingLink: null,
    category: 'Workshop',
    status: 'Completed',
    agenda: [
      'Command-line navigation essentials',
      'Editor extensions and shortcuts',
    ],
  },
  {
    id: 'cb-e5',
    division: 'capacity-development',
    title: 'Effective Note-Taking & Markdown Basics',
    description: 'Learned how to organize study notes and project documentation cleanly using Markdown.',
    details: 'Completed practical lab helping members build maintainable documentation for future SPEC cohorts.',
    date: '2026-11-19',
    time: '2:30 PM – 4:00 PM',
    location: 'Seminar Room A',
    meetingLink: null,
    category: 'Training',
    status: 'Completed',
    agenda: [
      'Markdown formatting essentials',
      'Structuring technical summaries',
    ],
  },
]

const MONTH_SHORT = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

export function formatEventDateParts(isoDate) {
  const [year, month, day] = String(isoDate || '').split('-').map(Number)
  if (!year || !month || !day) return { month: 'TBD', day: '--', full: 'Date TBD' }
  const monthLabel = MONTH_SHORT[month - 1] || 'TBD'
  const dateObj = new Date(Date.UTC(year, month - 1, day))
  const full = dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
  return { month: monthLabel, day: String(day).padStart(2, '0'), full }
}

// Strictly filters by a single division slug. Never falls back to another division.
export function getEventsForDivision(divisionSlug) {
  const division = getDivision(divisionSlug)
  if (!division) return []
  return demoEvents.filter((event) => event.division === division.slug)
}

// Returns all events for admins, or strictly the member's assigned division's events.
// Unassigned members receive an empty array.
export function getVisibleEventsForUser(user) {
  if (!user) return []
  if (isAdmin(user)) return demoEvents
  const assigned = getUserDivision(user)
  if (!assigned) return []
  return getEventsForDivision(assigned.slug)
}

// Splits events into upcoming (Ongoing first, then chronological ascending)
// and past (reverse chronological descending for easy browsing).
export function getEventStatus(event, referenceDate = new Date()) {
  if (event.status === 'Cancelled') return 'Cancelled'
  const today = new Date(referenceDate)
  today.setHours(0, 0, 0, 0)
  const date = new Date(`${event.date}T00:00:00`)
  if (Number.isNaN(date.getTime())) return event.status || 'Upcoming'
  date.setHours(0, 0, 0, 0)
  if (date.getTime() < today.getTime()) return 'Completed'
  return date.getTime() === today.getTime() ? 'Ongoing' : 'Upcoming'
}

export function splitAndSortEvents(events) {
  const upcoming = events
    .filter((event) => getEventStatus(event) === 'Ongoing' || getEventStatus(event) === 'Upcoming')
    .sort((a, b) => {
      const firstStatus = getEventStatus(a)
      const secondStatus = getEventStatus(b)
      if (firstStatus !== secondStatus) {
        return firstStatus === 'Ongoing' ? -1 : 1
      }
      return a.date.localeCompare(b.date)
    })

  const past = events
    .filter((event) => getEventStatus(event) === 'Completed')
    .sort((a, b) => b.date.localeCompare(a.date))

  return { upcoming, past }
}

// Small preview helper for the Member Dashboard — strictly division-scoped.
export function getUpcomingPreviewEvents(user, limit = 3) {
  const visible = getVisibleEventsForUser(user)
  const { upcoming } = splitAndSortEvents(visible)
  return upcoming.slice(0, limit)
}
