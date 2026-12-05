// Single source of truth for divisions. Login, Apply and the division pages all read from here.
export const divisions = [
  { slug: 'competitive', name: 'Competitive', icon: '🏆', blurb: 'Contests, practice sessions and algorithms.' },
  { slug: 'development', name: 'Development', icon: '💻', blurb: 'Web and mobile apps built in teams.' },
  { slug: 'Capacity Development', name: 'Capacity Development', icon: '🧠', blurb: 'Learning and building our capacity.' },
]

export const getDivision = (slug) => divisions.find((d) => d.slug === slug)
