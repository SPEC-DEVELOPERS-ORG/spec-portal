import { useState } from 'react'
import Reveal from './Reveal'
import Photo from './Photo'
import { achievements } from '../../data/welcomeContent'

const filters = [
  ['All', 'All'],
  ['Achievement', 'Achievements'],
  ['Event', 'Events'],
]

export default function Achievements() {
  const [filter, setFilter] = useState('All')
  const items = achievements.filter((a) => filter === 'All' || a.type === filter)

  return (
    <section id="achievements" className="bg-tint">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold">Achievements and past events</h2>
          <p className="mt-2 text-mute">Highlights from what we have built, won and organized together.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {filters.map(([value, label]) => (
              <button
                key={value}
                onClick={() => setFilter(value)}
                className={`rounded-full px-4 py-1.5 text-sm transition ${
                  filter === value ? 'bg-spec text-white' : 'bg-page text-ink hover:text-spec'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 120}>
              <article className="group overflow-hidden rounded-2xl border border-line bg-page">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="h-full w-full transition duration-500 group-hover:scale-105">
                    <Photo src={item.image} alt={item.title} icon={item.icon} tone={i} />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-page/90 px-3 py-1 text-xs font-semibold text-ink">
                    {item.type}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-semibold">{item.title}</h3>
                    <span className="text-sm text-mute">{item.year}</span>
                  </div>
                  {item.text && <p className="mt-1 text-sm text-mute">{item.text}</p>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
