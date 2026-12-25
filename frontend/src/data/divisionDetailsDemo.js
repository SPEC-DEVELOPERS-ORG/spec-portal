// Scoped frontend prototype/demo data for Division Details.
// Do NOT treat roadmap statuses or teammate entries as live backend records.
// Every getter strictly filters by division slug and never falls back to another division.
import { canUseSampleData } from './sampleData'

const ROADMAPS = {
  competitive: [
    {
      stage: 1,
      title: 'Programming & Complexity Basics',
      summary: 'Build reliable coding speed and evaluate time and space trade-offs.',
      skills: ['C++ / Python Fluency', 'Big-O Analysis', 'STL / Built-in Collections'],
      milestones: [
        { title: 'Master fast I/O and core language syntax', duration: 'Week 1', status: 'completed' },
        { title: 'Analyze time & memory constraints before coding', duration: 'Week 2', status: 'completed' },
      ],
    },
    {
      stage: 2,
      title: 'Core Algorithms & Problem Patterns',
      summary: 'Recognize recurring contest patterns and solve Div. 3 / Div. 2 problems reliably.',
      skills: ['Binary Search', 'Two Pointers', 'Prefix Sums', 'Greedy Thinking'],
      milestones: [
        { title: 'Two pointers, sliding window & prefix sums', duration: 'Week 3–4', status: 'in_progress' },
        { title: 'Sorting, binary search on answer & greedy proofs', duration: 'Week 5', status: 'upcoming' },
      ],
    },
    {
      stage: 3,
      title: 'Graphs, Trees & Dynamic Programming',
      summary: 'Tackle intermediate contest problems across traversal and optimization topics.',
      skills: ['BFS / DFS', 'Shortest Paths', 'State Transition Design', 'Memoization'],
      milestones: [
        { title: 'Graph traversal, trees & Dijkstra fundamentals', duration: 'Week 6–7', status: 'upcoming' },
        { title: '1D & 2D dynamic programming practice set', duration: 'Week 8–9', status: 'upcoming' },
      ],
    },
    {
      stage: 4,
      title: 'Team Contest Readiness',
      summary: 'Coordinate problem division, debugging, and stress testing in team contests.',
      skills: ['Team Communication', 'Stress Testing', 'Time Management'],
      milestones: [
        { title: 'Complete two mock ICPC-style team rounds', duration: 'Week 10+', status: 'upcoming' },
      ],
    },
  ],
  development: [
    {
      stage: 1,
      title: 'Web & Collaboration Foundations',
      summary: 'Establish clean HTML, CSS, JavaScript, and Git habits for team projects.',
      skills: ['Semantic HTML', 'Modern CSS / Tailwind', 'JavaScript ES6+', 'Git & PR Workflow'],
      milestones: [
        { title: 'Git branching, pull requests & code review workflow', duration: 'Week 1', status: 'completed' },
        { title: 'Responsive layouts with modern CSS & Tailwind', duration: 'Week 2', status: 'completed' },
      ],
    },
    {
      stage: 2,
      title: 'Frontend Engineering with React',
      summary: 'Structure maintainable, accessible, and responsive single-page applications.',
      skills: ['Component Architecture', 'Hooks & Context', 'React Router', 'Accessibility'],
      milestones: [
        { title: 'Build reusable components with React & Tailwind CSS', duration: 'Week 3–4', status: 'in_progress' },
        { title: 'Client-side routing, state patterns & protected views', duration: 'Week 5', status: 'upcoming' },
      ],
    },
    {
      stage: 3,
      title: 'APIs, Data & Backend Integration',
      summary: 'Connect user interfaces safely to shared backend services and handle edge states.',
      skills: ['REST APIs', 'Async Error Handling', 'Auth Concepts', 'Database Basics'],
      milestones: [
        { title: 'Handle loading, empty & error states for API requests', duration: 'Week 6–7', status: 'upcoming' },
        { title: 'Collaborate on a shared API contract & data model', duration: 'Week 8', status: 'upcoming' },
      ],
    },
    {
      stage: 4,
      title: 'Shipping & Project Maintenance',
      summary: 'Polish quality, verify responsiveness, and present team-built software.',
      skills: ['Testing Basics', 'Performance Hygiene', 'Deployment', 'Documentation'],
      milestones: [
        { title: 'Ship a team project to the SPEC Showcase', duration: 'Week 9+', status: 'upcoming' },
      ],
    },
  ],
  'capacity-development': [
    {
      stage: 1,
      title: 'Developer Environment & Essentials',
      summary: 'Get comfortable with core tools used across every software engineering track.',
      skills: ['Terminal Basics', 'VS Code Workflows', 'Git Fundamentals'],
      milestones: [
        { title: 'Linux/CLI basics & clean project setup', duration: 'Week 1', status: 'completed' },
        { title: 'Version control fundamentals with Git & GitHub', duration: 'Week 2', status: 'completed' },
      ],
    },
    {
      stage: 2,
      title: 'Technical Writing & Documentation',
      summary: 'Explain systems, decisions, and onboarding steps clearly for teammates.',
      skills: ['Markdown', 'README Structure', 'Issue Writing', 'Clear Summaries'],
      milestones: [
        { title: 'Write clear project READMEs & issue descriptions', duration: 'Week 3–4', status: 'in_progress' },
        { title: 'Document workshop notes & reusable guides', duration: 'Week 5', status: 'upcoming' },
      ],
    },
    {
      stage: 3,
      title: 'Collaboration & Peer Mentoring',
      summary: 'Support healthy team habits, constructive feedback, and member onboarding.',
      skills: ['Code Review Etiquette', 'Active Listening', 'Study Planning'],
      milestones: [
        { title: 'Facilitate a small-group peer study check-in', duration: 'Week 6–7', status: 'upcoming' },
      ],
    },
    {
      stage: 4,
      title: 'Presentations & Club Leadership',
      summary: 'Deliver confident technical demos and help coordinate learning sessions.',
      skills: ['Demo Storytelling', 'Session Facilitation', 'Time Management'],
      milestones: [
        { title: 'Lead a lightning talk or mini-workshop', duration: 'Week 8+', status: 'upcoming' },
      ],
    },
  ],
}

const RESOURCES = {
  competitive: [
    {
      id: 'cp-r1',
      title: 'CP-Algorithms',
      type: 'Documentation',
      description: 'Clear explanations and implementations for classic competitive programming algorithms and data structures.',
      url: 'https://cp-algorithms.com/',
    },
    {
      id: 'cp-r2',
      title: 'USACO Guide',
      type: 'Guide',
      description: 'Structured learning path with curated problem lists spanning bronze through advanced contest topics.',
      url: 'https://usaco.guide/',
    },
    {
      id: 'cp-r3',
      title: 'CSES Problem Set',
      type: 'Practice',
      description: 'High-signal collection of foundational sorting, DP, graph, and range query problems.',
      url: 'https://cses.fi/problemset/',
    },
    {
      id: 'cp-r4',
      title: 'Codeforces EDU',
      type: 'Tutorial',
      description: 'Interactive video lessons and practice sets covering binary search, two pointers, and DSU.',
      url: 'https://codeforces.com/edu/courses',
    },
  ],
  development: [
    {
      id: 'dev-r1',
      title: 'React Official Documentation',
      type: 'Documentation',
      description: 'Up-to-date guides on components, hooks, state management, and modern React patterns.',
      url: 'https://react.dev/learn',
    },
    {
      id: 'dev-r2',
      title: 'MDN Web Docs',
      type: 'Documentation',
      description: 'Reliable reference for HTML, CSS, JavaScript, accessibility, and browser APIs.',
      url: 'https://developer.mozilla.org/en-US/',
    },
    {
      id: 'dev-r3',
      title: 'Tailwind CSS Docs',
      type: 'Documentation',
      description: 'Utility-first styling reference, responsive breakpoints, and theming with CSS variables.',
      url: 'https://tailwindcss.com/docs',
    },
    {
      id: 'dev-r4',
      title: 'React Router Documentation',
      type: 'Tutorial',
      description: 'Guides for nested routes, layouts, URL params, and navigation patterns.',
      url: 'https://reactrouter.com/start/declarative/routing',
    },
  ],
  'capacity-development': [
    {
      id: 'cb-r1',
      title: 'Pro Git Book',
      type: 'Guide',
      description: 'Complete free guide covering Git fundamentals, branching strategies, and team workflows.',
      url: 'https://git-scm.com/book/en/v2',
    },
    {
      id: 'cb-r2',
      title: 'GitHub Docs — Getting Started',
      type: 'Documentation',
      description: 'Practical guides on repositories, pull requests, issues, and collaborative code review.',
      url: 'https://docs.github.com/en/get-started',
    },
    {
      id: 'cb-r3',
      title: 'Markdown Guide',
      type: 'Tutorial',
      description: 'Simple reference for writing clear READMEs, technical notes, and documentation.',
      url: 'https://www.markdownguide.org/getting-started/',
    },
    {
      id: 'cb-r4',
      title: 'The Missing Semester of Your CS Education',
      type: 'Practice',
      description: 'Hands-on lectures on shell scripting, editors, debugging, and essential engineering tools.',
      url: 'https://missing.csail.mit.edu/',
    },
  ],
}

const TEAMMATES = {
  competitive: [
    { id: 'cp-m1', division: 'competitive', name: 'Sample Lead (CP)', role: 'Division Lead', year: 'Year 4', skills: ['Graphs', 'DP'], avatarUrl: null },
    { id: 'cp-m2', division: 'competitive', name: 'Sample Mentor (CP)', role: 'Mentor', year: 'Year 3', skills: ['Greedy', 'C++'], avatarUrl: null },
    { id: 'cp-m3', division: 'competitive', name: 'Sample Member A', role: 'Member', year: 'Year 2', skills: ['Binary Search', 'Python'], avatarUrl: null },
    { id: 'cp-m4', division: 'competitive', name: 'Sample Member B', role: 'Member', year: 'Year 1', skills: ['STL', 'Problem Solving'], avatarUrl: null },
  ],
  development: [
    { id: 'dev-m1', division: 'development', name: 'Sample Lead (Dev)', role: 'Division Lead', year: 'Year 4', skills: ['React', 'Architecture'], avatarUrl: null },
    { id: 'dev-m2', division: 'development', name: 'Sample Mentor (Dev)', role: 'Mentor', year: 'Year 3', skills: ['APIs', 'PostgreSQL'], avatarUrl: null },
    { id: 'dev-m3', division: 'development', name: 'Sample Member C', role: 'Member', year: 'Year 2', skills: ['Tailwind CSS', 'UI'], avatarUrl: null },
    { id: 'dev-m4', division: 'development', name: 'Sample Member D', role: 'Member', year: 'Year 2', skills: ['JavaScript', 'Git'], avatarUrl: null },
  ],
  'capacity-development': [
    { id: 'cb-m1', division: 'capacity-development', name: 'Sample Lead (CB)', role: 'Division Lead', year: 'Year 4', skills: ['Mentoring', 'Leadership'], avatarUrl: null },
    { id: 'cb-m2', division: 'capacity-development', name: 'Sample Mentor (CB)', role: 'Mentor', year: 'Year 3', skills: ['Docs', 'Git'], avatarUrl: null },
    { id: 'cb-m3', division: 'capacity-development', name: 'Sample Member E', role: 'Member', year: 'Year 2', skills: ['Markdown', 'Presentations'], avatarUrl: null },
    { id: 'cb-m4', division: 'capacity-development', name: 'Sample Member F', role: 'Member', year: 'Year 1', skills: ['CLI', 'Teamwork'], avatarUrl: null },
  ],
}

export function getDivisionRoadmap(slug) {
  return canUseSampleData && slug && Object.hasOwn(ROADMAPS, slug) ? ROADMAPS[slug] : null
}

// Dashboard progress and its milestone preview derive from these same records.
export function getDashboardRoadmap(slug) {
  const stages = getDivisionRoadmap(slug)
  if (!stages) return null

  const milestones = stages.flatMap((stage) =>
    stage.milestones.map((milestone, index) => ({
      ...milestone,
      id: `${slug}-${stage.stage}-${index + 1}`,
      stage: stage.stage,
    }))
  )
  const activeStage =
    stages.find((stage) => stage.milestones.some((item) => item.status === 'in_progress')) ||
    stages.find((stage) => stage.milestones.some((item) => item.status === 'upcoming')) ||
    stages[stages.length - 1]
  const upcomingMilestones = milestones.filter((item) => item.status !== 'completed')

  return {
    stage: `Stage ${activeStage.stage} of ${stages.length}: ${activeStage.title}`,
    completedCount: milestones.filter((item) => item.status === 'completed').length,
    totalCount: milestones.length,
    milestones: (upcomingMilestones.length ? upcomingMilestones : milestones).slice(0, 4),
  }
}

export function getDivisionResources(slug) {
  return slug && Object.hasOwn(RESOURCES, slug) ? RESOURCES[slug] : []
}

export function getDivisionTeammates(slug) {
  return canUseSampleData && slug && Object.hasOwn(TEAMMATES, slug) ? TEAMMATES[slug] : []
}
