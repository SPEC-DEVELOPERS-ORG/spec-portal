import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Logo from '../components/Logo'
import { divisions, getDivision } from '../data/divisions'

const years = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']
const field =
  'w-full rounded-xl border border-line bg-tint px-4 py-3 text-ink placeholder:text-mute outline-none focus:border-spec'

const Err = ({ msg }) => (msg ? <p role="alert" className="mt-1 text-sm text-red-500">{msg}</p> : null)

export default function ApplyDivision() {
  const [params] = useSearchParams()
  const preset = params.get('division')
  const [form, setForm] = useState({
    fullName: '', studentId: '', email: '', year: '', department: '',
    division: getDivision(preset) ? preset : '', skills: '', motivation: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.fullName.trim()) er.fullName = 'Enter your full name.'
    if (!form.studentId.trim()) er.studentId = 'Enter your student ID.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email address.'
    if (!form.division) er.division = 'Choose a division.'
    if (!form.motivation.trim()) er.motivation = 'Tell us why you want to join.'
    setErrors(er)
    if (Object.keys(er).length) return
    // TODO: send `form` to the backend. For now the application is only shown as sent.
    setSent(true)
  }

  const chosen = getDivision(form.division)

  return (
    <div className="min-h-screen bg-page text-ink">
      <header className="flex items-center justify-between border-b border-line px-6 py-4">
        <Link to="/" aria-label="Back to the welcome page" className="text-spec">
          <Logo width={58} />
        </Link>
        <Link to="/login" className="text-sm text-mute hover:text-spec">Sign in</Link>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-10">
        {sent ? (
          <div className="rounded-2xl border border-line bg-tint p-8 text-center">
            <div className="text-4xl" aria-hidden="true">{chosen?.icon}</div>
            <h1 className="mt-3 text-2xl font-semibold">Application sent</h1>
            <p className="mt-2 text-mute">
              Thanks, {form.fullName.trim().split(' ')[0]}. The {chosen?.name} team will review your application and contact you by email.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link to="/" className="rounded-xl border border-line px-5 py-2.5 font-semibold hover:border-spec">Back to welcome</Link>
              <Link to="/login" className="rounded-xl bg-spec px-5 py-2.5 font-semibold text-white hover:bg-spec-dark">Sign in</Link>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-5">
            <div>
              <h1 className="text-3xl font-semibold">Apply to a division</h1>
              <p className="mt-1 text-mute">Pick the path that fits you and tell us a little about yourself.</p>
            </div>

            <div>
              <div role="radiogroup" aria-label="Division" className="grid gap-3 sm:grid-cols-3">
                {divisions.map((d) => {
                  const on = form.division === d.slug
                  return (
                    <button
                      key={d.slug}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => set('division', d.slug)}
                      className={`rounded-xl border p-4 text-left transition ${on ? 'border-spec bg-spec/15' : 'border-line bg-tint hover:border-spec'}`}
                    >
                      <span className="text-2xl" aria-hidden="true">{d.icon}</span>
                      <span className="mt-2 block font-semibold">{d.name}</span>
                      <span className="block text-xs text-mute">{d.blurb}</span>
                    </button>
                  )
                })}
              </div>
              <Err msg={errors.division} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <input className={field} placeholder="Full name" aria-label="Full name" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} />
                <Err msg={errors.fullName} />
              </div>
              <div>
                <input className={field} placeholder="Student ID" aria-label="Student ID" value={form.studentId} onChange={(e) => set('studentId', e.target.value)} />
                <Err msg={errors.studentId} />
              </div>
              <div className="sm:col-span-2">
                <input className={field} type="email" placeholder="Email" aria-label="Email" value={form.email} onChange={(e) => set('email', e.target.value)} />
                <Err msg={errors.email} />
              </div>
              <select className={`${field} ${form.year ? '' : 'text-mute'}`} aria-label="Year of study" value={form.year} onChange={(e) => set('year', e.target.value)}>
                <option value="" className="bg-page text-ink">Year of study</option>
                {years.map((y) => <option key={y} className="bg-page text-ink">{y}</option>)}
              </select>
              <input className={field} placeholder="Department" aria-label="Department" value={form.department} onChange={(e) => set('department', e.target.value)} />
            </div>

            <input className={field} placeholder="Skills or experience (optional)" aria-label="Skills or experience" value={form.skills} onChange={(e) => set('skills', e.target.value)} />

            <div>
              <textarea className={`${field} min-h-28`} placeholder="Why do you want to join this division?" aria-label="Why do you want to join" value={form.motivation} onChange={(e) => set('motivation', e.target.value)} />
              <Err msg={errors.motivation} />
            </div>

            <button className="w-full rounded-xl bg-spec py-3 font-semibold text-white transition hover:bg-spec-dark">Send application</button>
          </form>
        )}
      </main>
    </div>
  )
}
