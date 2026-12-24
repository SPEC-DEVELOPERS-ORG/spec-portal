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
    <section id="achievements" className="bg-tint px-6 py-10 md:px-12">
     
      <Reveal>
        <h2 className="text-xl font-bold uppercase tracking-[0.2em] text-spec md:text-3xl">
          ACHIEVEMENT AND PAST EVENTS
        </h2>
      </Reveal>

      <div className="mx-auto max-w-7xl py-10">
        <Reveal>
          <p className="mt-2 text-lg text-mute">Highlights from what we have built, won and organized together.</p>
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

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 120}>
              <article className="group overflow-hidden rounded-2xl border border-line bg-page">
                <div className="aspect-[4/3] overflow-hidden">
                  <div className="h-full w-full transition duration-500 group-hover:scale-105">
                    <Photo src={item.image} alt={item.title} icon={item.icon} tone={i} />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-semibold text-spec">{item.title}</h3>
                    <span className="text-sm text-mute">{item.year}</span>
                  </div>
                  <p className="mt-2 text-mute">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}