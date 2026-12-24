// Single source of truth for divisions. Login, Apply and the division pages all read from here.
export const divisions = [
  { slug: 'competitive', name: 'Competitive', icon: '🏆', blurb: 'Contests, practice sessions and algorithms.' },
  { slug: 'development', name: 'Development', icon: '💻', blurb: 'Web and mobile apps built in teams.' },
  { slug: 'capacity-building', name: 'Capacity Building', icon: '🧠', blurb: 'Building tech skills from zero to hero.' },
]

export const getDivision = (slug) => divisions.find((d) => d.slug === slug)