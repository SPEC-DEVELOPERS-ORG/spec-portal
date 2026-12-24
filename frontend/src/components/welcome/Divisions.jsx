import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { divisionCards } from '../../data/welcomeContent'

export default function Divisions() {
  return (
    <section id="divisions" className="bg-tint px-6 py-10 md:px-12">
      <Reveal>
        <h2 className="text-xl font-bold uppercase tracking-[0.2em] text-spec md:text-3xl">
          OUR DIVISIONS
        </h2>
      </Reveal>

      <div className="mx-auto max-w-7xl py-10">
        <Reveal>
          <p className="text-lg text-mute">Three paths, one club. Pick the one that fits you.</p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {divisionCards.map((d, i) => (
            <Reveal key={d.id} delay={i * 120} className="h-full">
             <article className="flex h-full flex-col rounded-2xl border border-line bg-page p-6 transition duration-300 hover:-translate-y-1 hover:border-spec">
                <h3 className="mt-4 text-xl font-semibold text-spec">{d.title} <span className="text-4xl" aria-hidden="true">{d.icon}</span></h3>
                <p className="mt-2 text-mute">{d.text}</p>

                {d.activities && (
                  <>
                    <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-ink">Key activities</p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-mute">
                      {d.activities.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </>
                )}

                {/* mt-auto pushes the button to the bottom so all three line up */}
                <div className="mt-auto pt-6">
  <Link
    to={`/apply?division=${d.slug}`}
    className="inline-block rounded-xl bg-spec px-5 py-2.5 font-semibold text-white transition hover:bg-spec-dark"
  >
    Apply now
  </Link>
</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}