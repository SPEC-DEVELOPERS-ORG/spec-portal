import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function JoinCta() {
  return (
    <section className="bg-spec px-6 py-16 text-center text-white dark:bg-[#12394f]">
      <Reveal>
        <h2 className="text-3xl font-semibold">Ready to build with us?</h2>
        <p className="mt-2 text-white/85">Sign in to your division or apply to join one.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/login" className="rounded-xl bg-white px-6 py-3 font-semibold text-navy transition hover:-translate-y-0.5">
            Get started
          </Link>
                    <a href="#divisions" className="rounded-xl border border-white/60 px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:bg-white/10">
            Apply to Division
          </a>
        </div>
      </Reveal>
      <p className="mt-12 text-xs text-white/70">
        © {new Date().getFullYear()} SPEC, Software Programming and Engineering Club
      </p>
    </section>
  )
}
