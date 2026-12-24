import Reveal from './Reveal'
import { about } from '../../data/welcomeContent'

export default function About() {
  return (
    <section id="about" className="flex min-h-screen flex-col px-6 py-10 md:px-12">
     
      <Reveal>
        <h1 className="text-xl font-bold uppercase tracking-[0.2em] text-spec md:text-3xl">
          ABOUT SPEC
        </h1>
      </Reveal>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center py-10">
        <Reveal delay={100}>
          <h2 className="mt-2 text-lg text-mute">{about.title}</h2>
        </Reveal>

 
        <div className="mt-8 flow-root">
         
          <Reveal delay={200} className="mb-6 w-full md:float-left md:mr-10 md:w-[55%]">
            <img
              src={about.image}
              alt="SPEC club members"
              className="h-auto w-full rounded-2xl border border-line transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            />
          </Reveal>

          <div className="space-y-5 text-xl leading-relaxed text-mute">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}