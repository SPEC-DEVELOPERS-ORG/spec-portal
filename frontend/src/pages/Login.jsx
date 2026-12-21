import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import Logo from '../components/Logo'
import { divisions } from '../data/divisions'

const field =
  'w-full rounded-xl border border-line bg-tint px-4 py-3.5 text-ink placeholder:text-mute outline-none focus:border-spec'

export default function Login() {
  const [id, setId] = useState('')
  const [password, setPassword] = useState('')
  const [division, setDivision] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!id.trim() || !password) return setError('Enter your student ID or email and your password.')
    const role = id.toLowerCase().includes('admin') ? 'admin' : 'student'
    if (role !== 'admin' && !division) return setError('Choose your division to continue.')
    setError('')
    // FAKE login for now. An ID containing "admin" gets the admin role (for testing).
    login({
      name: id.trim(),
      role,
      division: division || null,
      membershipStatus: 'approved',
    })
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      {/* left: brand panel */}
      <div className="relative flex min-h-[190px] items-center justify-center overflow-hidden bg-spec p-6 text-center text-white">
        <span aria-hidden="true" className="absolute -left-4 top-[10%] h-[70px] w-[70px] animate-float border-[1.5px] border-[#5aa6cb]" />
        <span aria-hidden="true" className="absolute -right-3 bottom-[12%] h-14 w-14 animate-float border-[1.5px] border-[#5aa6cb]" style={{ animationDelay: '1.5s' }} />
        <Link to="/" className="relative" aria-label="Back to the welcome page">
          <div className="flex justify-center">
            <Logo width={170} animate />
          </div>
          <p className="mt-3 text-xs font-semibold tracking-[0.16em]">
            SOFTWARE PROGRAMMING<br />AND ENGINEERING CLUB
          </p>
        </Link>
      </div>

      {/* right: form */}
      <div className="flex items-center justify-center bg-page p-8 text-ink">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-3" noValidate>
          <h1 className="text-3xl font-semibold">Welcome back</h1>
          <p className="pb-3 text-mute">Sign in to your club portal</p>

          <label className="sr-only" htmlFor="id">Student ID or email</label>
          <input id="id" className={field} placeholder="Student ID or email" value={id} onChange={(e) => setId(e.target.value)} />

          <label className="sr-only" htmlFor="password">Password</label>
          <input id="password" className={field} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <label className="sr-only" htmlFor="division">Division</label>
          <div className="relative">
            <select
              id="division"
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className={`${field} appearance-none pr-11 ${division ? '' : 'text-mute'}`}
            >
              <option value="" className="bg-page text-ink">Select your division</option>
              {divisions.map((d) => (
                <option key={d.slug} value={d.slug} className="bg-page text-ink">
                  {d.icon} {d.name}
                </option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mute" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>

          {error && <p role="alert" className="text-sm text-red-500">{error}</p>}

          <button className="w-full rounded-xl bg-spec py-3 font-semibold text-white transition hover:bg-spec-dark">Sign in</button>

          <p className="pt-2 text-center text-mute">
            New to SPEC?{' '}
            <Link to={`/apply${division ? `?division=${division}` : ''}`} className="font-semibold text-spec underline">
              Apply to Division
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
