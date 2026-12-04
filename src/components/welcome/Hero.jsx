import { Link } from 'react-router-dom'
import Logo from '../Logo'

const rings = [
  { size: 'min(88vmin, 640px)', anim: 'animate-spin-slow', opacity: 'opacity-50' },
  { size: 'min(62vmin, 450px)', anim: 'animate-spin-slower', opacity: 'opacity-70' },
  { size: 'min(40vmin, 290px)', anim: 'animate-spin-slow', opacity: '' },
]

const corners = [
  { size: 80, pos: { left: -20, top: '6%' }, delay: 0 },
  { size: 96, pos: { right: -24, top: '12%' }, delay: 1 },
  { size: 60, pos: { left: '8%', bottom: -22 }, delay: 2 },
  { size: 54, pos: { right: '10%', bottom: -18 }, delay: 3 },
]

export default function Hero() {
  return (
    <header className="relative flex min-h-screen items-center justify-center overflow-hidden bg-spec px-6 text-center text-white">
      {/* decorative squares */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {rings.map((r, i) => (
          <span
            key={i}
            className={`absolute border-[1.5px] border-[#5aa6cb] ${r.anim} ${r.opacity}`}
            style={{ width: r.size, height: r.size }}
          />
        ))}
      </div>
      {corners.map((c, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute animate-float border-[1.5px] border-[#5aa6cb]"
          style={{ width: c.size, height: c.size, animationDelay: `${c.delay}s`, ...c.pos }}
        />
      ))}

      <div className="relative z-10 max-w-xl">
        <div className="flex justify-center">
          <Logo width={260} animate />
        </div>
        <p
          className="mt-4 animate-fade-up text-xs font-semibold tracking-[0.18em]"
          style={{ animationDelay: '1.2s' }}
        >
          SOFTWARE PROGRAMMING AND ENGINEERING CLUB
        </p>
        <h1
          className="mt-5 animate-fade-up text-[clamp(26px,4.6vw,42px)] font-semibold leading-tight"
          style={{ animationDelay: '1.4s' }}
        >
          Build. Collaborate. Innovate.
        </h1>
        <div className="mt-8 flex animate-fade-up flex-wrap justify-center gap-3" style={{ animationDelay: '1.6s' }}>
          <Link
            to="/login"
            className="rounded-xl bg-white px-6 py-3 font-semibold text-navy transition hover:-translate-y-0.5"
          >
            Get started
          </Link>
          <Link
            to="/apply"
            className="rounded-xl border border-white/60 px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:bg-white/10"
          >
            Apply to Division
          </Link>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to the about section" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 hover:text-white">
        <svg className="animate-bounce" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
    </header>
  )
}
