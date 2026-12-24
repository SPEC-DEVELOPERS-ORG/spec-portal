import Reveal from './Reveal'
import Photo from './Photo'
import { memories } from '../../data/welcomeContent'

const tilt = ['-rotate-2', 'rotate-1', 'rotate-2', '-rotate-1', 'rotate-1', '-rotate-2']

export default function Memory({ onOpen }) {
  return (
    <section id="memory" className="px-6 py-10 md:px-12">
      {/* top left label, same style as ABOUT SPEC */}
      <Reveal>
        <h2 className="text-xl font-bold uppercase tracking-[0.2em] text-spec md:text-3xl">SPEC Memory</h2>
      </Reveal>

      <div className="mx-auto max-w-5xl py-10">
        <Reveal>
          <p className="text-lg text-mute">Moments from our events. Tap a photo to see it larger.</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
          {memories.map((m, i) => (
            <Reveal key={m.id} delay={(i % 3) * 120}>
              <button
                type="button"
                onClick={() => onOpen(m)}
                className={`block w-full rounded-lg border border-line bg-tint p-3 pb-4 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-spec ${tilt[i % tilt.length]}`}
              >
                <div className="aspect-square overflow-hidden rounded">
                  <Photo src={m.image} alt={m.caption} icon={m.icon} tone={m.tone} />
                </div>
                <p className="mt-3 text-center font-medium">{m.caption}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}