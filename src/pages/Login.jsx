import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from '../components/Logo'

export default function Login() {
  const [id, setId] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!id || !password) return alert('Please fill in both fields')
    // FAKE login: if the id contains "admin", make them an admin
    login({ name: id, role: id.includes('admin') ? 'admin' : 'student' })
    navigate('/home')
  }

  const input =
    'w-full rounded-xl border border-white/10 bg-card px-4 py-4 text-white placeholder-white/40 outline-none focus:border-spec'

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="hidden flex-col items-center justify-center bg-spec text-white md:flex">
        <Logo className="text-6xl" />
        <p className="mt-4 text-center text-sm font-semibold uppercase tracking-[0.25em]">
          Software Programming<br />and Engineering Club
        </p>
      </div>

      <div className="flex items-center justify-center bg-navy p-8 text-white">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
          <h1 className="text-3xl font-bold">Welcome back</h1>
          <p className="text-white/70">Sign in to your club portal</p>

          <input className={input} placeholder="Student ID or email" value={id} onChange={(e) => setId(e.target.value)} />
          <input className={input} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <button className="w-full rounded-xl bg-spec py-3 font-medium hover:bg-spec-dark">Sign in</button>

          <p className="text-center text-white/70">
            New to SPEC? <Link to="/register" className="text-spec underline">Create account</Link>
          </p>
          <p className="text-center text-sm text-white/60 underline">Admin? Sign in with your staff account</p>
        </form>
      </div>
    </div>
  )
}