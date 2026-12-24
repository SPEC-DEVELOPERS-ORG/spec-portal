import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import Logo from '../components/Logo'
import { getDivision } from '../data/divisions'
import {  Navigate, } from 'react-router-dom'

const years = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']
const field =
  'w-full rounded-xl border border-line bg-tint px-4 py-3 text-ink placeholder:text-mute outline-none focus:border-spec'

const Err = ({ msg }) => (msg ? <p role="alert" className="mt-1 text-sm text-red-500">{msg}</p> : null)

// empty is fine; otherwise it must look like https://something.com
const isLink = (v) => !v.trim() || /^https?:\/\/\S+\.\S+/.test(v.trim())
const linkError = 'Enter a full link starting with https://'

export default function ApplyDivision() {
  const [params] = useSearchParams()
  const preset = params.get('division')
  const [form, setForm] = useState({
    fullName: '', studentId: '', email: '', year: '', department: '',
    division: getDivision(preset) ? preset : '',
    applyType: '', groupName: '', teamSize: 2, members: [{ name: '', id: '' }], soloAgree: false,
    github: '', portfolio: '', linkedin: '', projectTitle: '', projectDesc: '',
    skills: '', motivation: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  // team size includes the applicant, so we need (size - 1) teammate rows
  const setTeamSize = (n) =>
    setForm((f) => ({
      ...f,
      teamSize: n,
      members: Array.from({ length: n - 1 }, (_, i) => f.members[i] || { name: '', id: '' }),
    }))

  const setMember = (i, key, value) =>
    setForm((f) => ({
      ...f,
      members: f.members.map((m, idx) => (idx === i ? { ...m, [key]: value } : m)),
    }))

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.fullName.trim()) er.fullName = 'Enter your full name.'
    if (!form.studentId.trim()) er.studentId = 'Enter your student ID.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email address.'
    if (!form.applyType) er.applyType = 'Choose team or solo.'
    if (form.applyType === 'team') {
      if (!form.groupName.trim()) er.groupName = 'Enter your group name.'
      if (form.members.some((m) => !m.name.trim() || !m.id.trim()))
        er.members = 'Enter the name and ID of every teammate.'
    }
    if (form.applyType === 'solo' && !form.soloAgree) er.soloAgree = 'Please agree to continue as a solo applicant.'
    if (!isLink(form.github)) er.github = linkError
    if (!isLink(form.portfolio)) er.portfolio = linkError
    if (!isLink(form.linkedin)) er.linkedin = linkError
    if (!form.motivation.trim()) er.motivation = 'Tell us why you want to join.'
    setErrors(er)
    if (Object.keys(er).length) return
    // TODO: send `form` to the backend. For now the application is only shown as sent.
    setSent(true)
  }

  const chosen = getDivision(form.division)
    // no division chosen: send them to the Divisions section to pick one
  if (!chosen) return <Navigate to="/#divisions" replace />
  return (
    <div className="min-h-screen bg-page text-ink">
      <header className="flex items-center justify-between border-b border-line px-6 py-4">
        <Link to="/" aria-label="Back to the welcome page" className="text-spec">
          <Logo width={58} />
        </Link>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link to="/login" className="text-sm text-mute hover:text-spec">Sign in</Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-10">
        {sent ? (
          <div className="rounded-2xl border border-line bg-tint p-8 text-center">
            <div className="text-4xl" aria-hidden="true">{chosen?.icon ?? '✅'}</div>
            <h1 className="mt-3 text-2xl font-semibold">Application sent</h1>
            <p className="mt-2 text-mute">
              Thanks, {form.fullName.trim().split(' ')[0]}. {chosen ? `The ${chosen.name} team` : 'The SPEC team'} will review your application and contact you by email.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link to="/" className="rounded-xl border border-line px-5 py-2.5 font-semibold hover:border-spec">Back to welcome</Link>
              <Link to="/login" className="rounded-xl bg-spec px-5 py-2.5 font-semibold text-white hover:bg-spec-dark">Sign in</Link>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-5">
                       <div>
  <h1 className="text-3xl font-semibold">Apply to {chosen.name} division</h1>
  <p className="mt-1 text-mute">Tell us a little about yourself.</p>
</div>

            {/* personal details */}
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

            {/* team or solo */}
            <fieldset>
              <legend className="mb-2 font-semibold">Are you applying with a team or solo?</legend>
              <div className="flex flex-wrap gap-3">
                {[['team', 'With a team'], ['solo', 'Solo']].map(([value, label]) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 transition ${
                      form.applyType === value ? 'border-spec bg-spec/15' : 'border-line bg-tint hover:border-spec'
                    }`}
                  >
                    <input
                      type="radio"
                      name="applyType"
                      value={value}
                      checked={form.applyType === value}
                      onChange={() => set('applyType', value)}
                      className="accent-spec"
                    />
                    {label}
                  </label>
                ))}
              </div>
              <Err msg={errors.applyType} />
            </fieldset>

            {form.applyType === 'team' && (
              <div className="space-y-4 rounded-2xl border border-line bg-tint p-4">
                <div>
                  <input className={`${field} !bg-page`} placeholder="Name of the group" aria-label="Name of the group" value={form.groupName} onChange={(e) => set('groupName', e.target.value)} />
                  <Err msg={errors.groupName} />
                </div>

                <div>
                  <label htmlFor="teamSize" className="mb-1 block text-sm text-mute">Number of team members (including you)</label>
                  <select id="teamSize" className={`${field} !bg-page`} value={form.teamSize} onChange={(e) => setTeamSize(Number(e.target.value))}>
                    {[2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n} className="bg-page text-ink">{n}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="mb-2 text-sm font-semibold">Name and ID of your teammates</p>
                  <div className="space-y-3">
                    {form.members.map((m, i) => (
                      <div key={i} className="grid gap-3 sm:grid-cols-2">
                        <input className={`${field} !bg-page`} placeholder={`Teammate ${i + 1} full name`} aria-label={`Teammate ${i + 1} full name`} value={m.name} onChange={(e) => setMember(i, 'name', e.target.value)} />
                        <input className={`${field} !bg-page`} placeholder={`Teammate ${i + 1} student ID`} aria-label={`Teammate ${i + 1} student ID`} value={m.id} onChange={(e) => setMember(i, 'id', e.target.value)} />
                      </div>
                    ))}
                  </div>
                  <Err msg={errors.members} />
                </div>
              </div>
            )}

            {form.applyType === 'solo' && (
              <div className="rounded-2xl border border-line bg-tint p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="radio"
                    name="soloAgree"
                    checked={form.soloAgree}
                    onChange={() => set('soloAgree', true)}
                    className="mt-1 accent-spec"
                  />
                  <span>I agree to be randomly matched with other solo applicants later.</span>
                </label>
                <Err msg={errors.soloAgree} />
              </div>
            )}

            {/* links */}
            <div className="space-y-4">
              <div>
                <input className={field} placeholder="GitHub link (https://github.com/username)" aria-label="GitHub link" value={form.github} onChange={(e) => set('github', e.target.value)} />
                <Err msg={errors.github} />
              </div>
              <div>
                <input className={field} placeholder="Portfolio link" aria-label="Portfolio link" value={form.portfolio} onChange={(e) => set('portfolio', e.target.value)} />
                <Err msg={errors.portfolio} />
              </div>
              <div>
                <input className={field} placeholder="LinkedIn link" aria-label="LinkedIn link" value={form.linkedin} onChange={(e) => set('linkedin', e.target.value)} />
                <Err msg={errors.linkedin} />
              </div>
            </div>

            {/* project */}
            <div className="space-y-4">
              <input className={field} placeholder="Project title" aria-label="Project title" value={form.projectTitle} onChange={(e) => set('projectTitle', e.target.value)} />
              <textarea className={`${field} min-h-28`} placeholder="Project description" aria-label="Project description" value={form.projectDesc} onChange={(e) => set('projectDesc', e.target.value)} />
            </div>

            <input className={field} placeholder="Skills or experience (optional)" aria-label="Skills or experience" value={form.skills} onChange={(e) => set('skills', e.target.value)} />

            <div>
              <textarea className={`${field} min-h-28`} placeholder="Why do you want to join?" aria-label="Why do you want to join" value={form.motivation} onChange={(e) => set('motivation', e.target.value)} />
              <Err msg={errors.motivation} />
            </div>

            <button className="w-full rounded-xl bg-spec py-3 font-semibold text-white transition hover:bg-spec-dark">Send application</button>
          </form>
        )}
      </main>
    </div>
  )
}