import Reveal from "./Reveal";
import { about } from "../../data/welcomeContent";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center"
    >
      <Reveal>
        <h2 className="text-3xl font-semibold">{about.title}</h2>
        <div className="mt-5 space-y-4 leading-relaxed text-mute">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Reveal>

      <div className="space-y-3">
        {about.values.map((v, i) => (
          <Reveal key={v.title} delay={i * 120}>
            <div className="flex items-start gap-4 rounded-2xl border border-line bg-tint p-4">
              <span
                className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-spec text-xl"
                aria-hidden="true"
              >
                {v.icon}
              </span>
              <div>
                <h3 className="font-semibold">{v.title}</h3>
                <p className="text-sm text-mute">{v.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
