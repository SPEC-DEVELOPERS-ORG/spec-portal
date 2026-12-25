// Single source of truth for divisions. Login, Apply, Dashboard, and division pages read from here.
export const divisions = [
  {
    slug: 'competitive',
    name: 'Competitive',
    icon: '🏆',
    blurb: 'Problem solving, algorithms, and programming contests.',
    objectives: [
      'Strengthen algorithmic thinking and core data structure fluency.',
      'Prepare teams consistently for local, regional, and international contests.',
      'Build speed, accuracy, and collaborative debugging habits under contest conditions.',
    ],
    focusAreas: [
      'Algorithms & Data Structures',
      'Dynamic Programming & Graphs',
      'Contest Strategy',
      'Editorial Discussions',
    ],
    activitiesOverview:
      'Competitive Division members train through structured practice sets, timed contests, and peer-led solution walkthroughs to sharpen problem-solving skills together.',
    activities: [
      {
        title: 'Weekly Practice Contests',
        description: 'Timed problem-solving sessions designed to build contest readiness and stamina.',
      },
      {
        title: 'Algorithm Study Circles',
        description: 'Guided deep dives into graphs, greedy strategies, number theory, and DP.',
      },
      {
        title: 'Upsolving & Reviews',
        description: 'Collaborative post-contest analysis to turn missed problems into lasting skills.',
      },
    ],
  },
  {
    slug: 'development',
    name: 'Development',
    icon: '💻',
    blurb: 'Web and mobile software built collaboratively in teams.',
    objectives: [
      'Learn modern frontend, backend, and mobile engineering by shipping real software.',
      'Practice clean architecture, Git workflows, code reviews, and team collaboration.',
      'Build reliable tools and student-facing projects that contribute to SPEC and campus life.',
    ],
    focusAreas: [
      'Web & Mobile Engineering',
      'UI/UX & Responsive Design',
      'APIs & Databases',
      'Git & Code Review',
    ],
    activitiesOverview:
      'Development Division members work in small engineering teams—moving from design and planning through implementation, review, testing, and deployment.',
    activities: [
      {
        title: 'Hands-On Build Sprints',
        description: 'Team-based sessions focused on developing web and mobile applications end to end.',
      },
      {
        title: 'Peer Code Reviews',
        description: 'Structured pull request feedback to improve readability, maintainability, and quality.',
      },
      {
        title: 'Architecture & Stack Workshops',
        description: 'Practical sessions covering React, APIs, testing, and deployment workflows.',
      },
    ],
  },
  {
    slug: 'capacity-development',
    name: 'Capacity Building',
    icon: '🧠',
    blurb: 'Training, workshops, mentoring, and personal development.',
    objectives: [
      'Equip members with foundational technical and software engineering habits.',
      'Grow communication, documentation, leadership, and presentation confidence.',
      'Support peer mentoring and onboarding so every member progresses steadily.',
    ],
    focusAreas: [
      'Technical Foundations',
      'Mentoring & Onboarding',
      'Technical Writing',
      'Leadership & Teamwork',
    ],
    activitiesOverview:
      'Capacity Building focuses on member growth through guided workshops, mentoring circles, and practical skill-building labs that strengthen the entire club.',
    activities: [
      {
        title: 'Foundation Workshops',
        description: 'Beginner-friendly sessions covering developer tools, Git basics, and problem framing.',
      },
      {
        title: 'Mentoring & Study Check-ins',
        description: 'Small-group guidance helping newer members build consistent learning routines.',
      },
      {
        title: 'Communication & Demo Labs',
        description: 'Practice writing clear documentation and presenting technical work with confidence.',
      },
    ],
  },
]

const normalizeSlug = (value) =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')

export const getDivision = (slug) => {
  if (!slug) return undefined
  const target = normalizeSlug(slug)
  return divisions.find(
    (d) =>
      d.slug === slug ||
      d.slug === target ||
      (target === 'capacity-building' && d.slug === 'capacity-development')
  )
}
