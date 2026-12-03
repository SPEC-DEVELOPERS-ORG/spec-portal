import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'

export default function Welcome() {
  const [showPhoto, setShowPhoto] = useState(false)

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-spec text-white">
      {/* decorative squares */}
      {[400, 600, 800].map((size) => (
        <div
          key={size}
          style={{ width: size, height: size }}
          className="absolute animate-spin-slow border border-white/20"
        />
      ))}

      <div className="relative z-10 px-4 text-center animate-fade-up">
        <Logo className="text-7xl" />
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.25em]">
          Software Programming and Engineering Club
        </p>
        <h1 className="mt-10 text-5xl font-bold">Build. Compete. Ship.</h1>
        <p className="mx-auto mt-4 max-w-xl text-xl text-white/90">
          Teams, hackathons and projects from Jimma University's software club.
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <Link to="/login" className="rounded-xl bg-white px-6 py-3 text-navy font-medium hover:bg-gray-100">
            Get started
          </Link>
          <button
            onClick={() => setShowPhoto(true)}
            className="rounded-xl border border-white/50 px-6 py-3 hover:bg-white/10"
          >
            Meet the club
          </button>
        </div>
      </div>

      {/* photo popup */}
      {showPhoto && (
        <div
          onClick={() => setShowPhoto(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="max-w-lg rounded-2xl bg-card p-4">
            {/* put club photo in public/club.jpg */}
            <img src="/club.jpg" alt="SPEC club" className="rounded-xl" />
            <button onClick={() => setShowPhoto(false)} className="mt-3 w-full rounded-lg bg-spec py-2">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}