import { useEffect, useRef, useState } from 'react'
import { CloseIcon } from '../ui/Icons'
import { validateRegistration } from '../../data/eventRegistration'

const fieldClass = 'w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-mute focus:border-spec'

export default function EventRegistrationModal({ event, initialValues, onClose, onSubmit }) {
  const closeButtonRef = useRef(null)
  const [form, setForm] = useState({ fullName: '', email: '', studentId: '', message: '', ...initialValues })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  useEffect(() => {
    closeButtonRef.current?.focus()
    const onKeyDown = (keyEvent) => { if (keyEvent.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
    setFormError('')
  }

  const handleSubmit = (eventSubmit) => {
    eventSubmit.preventDefault()
    const nextErrors = validateRegistration(form)
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return
    const result = onSubmit(form)
    if (result?.message) setFormError(result.message)
  }

  return <div role="dialog" aria-modal="true" aria-labelledby="event-registration-title" onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-[1px] sm:p-5">
    <section onClick={(eventClick) => eventClick.stopPropagation()} className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-page p-5 text-ink shadow-xl sm:p-6">
      <header className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wide text-spec">Event registration</p><h2 id="event-registration-title" className="mt-1 text-xl font-semibold">{event.title}</h2><p className="mt-1 text-sm text-mute">Review your details before submitting.</p></div><button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close registration form" className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-xl text-mute hover:bg-tint hover:text-ink"><CloseIcon className="h-5 w-5" /></button></header>
      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div><label htmlFor="registration-name" className="mb-1.5 block text-sm font-medium">Full name</label><input id="registration-name" autoComplete="name" value={form.fullName} onChange={(eventChange) => updateField('fullName', eventChange.target.value)} aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? 'registration-name-error' : undefined} className={fieldClass} />{errors.fullName && <p id="registration-name-error" role="alert" className="mt-1 text-xs text-red-500">{errors.fullName}</p>}</div>
        <div><label htmlFor="registration-email" className="mb-1.5 block text-sm font-medium">Email address</label><input id="registration-email" type="email" autoComplete="email" value={form.email} onChange={(eventChange) => updateField('email', eventChange.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'registration-email-error' : undefined} className={fieldClass} />{errors.email && <p id="registration-email-error" role="alert" className="mt-1 text-xs text-red-500">{errors.email}</p>}</div>
        <div><label htmlFor="registration-student-id" className="mb-1.5 block text-sm font-medium">Student ID</label><input id="registration-student-id" autoComplete="off" value={form.studentId} onChange={(eventChange) => updateField('studentId', eventChange.target.value)} aria-invalid={Boolean(errors.studentId)} aria-describedby={errors.studentId ? 'registration-id-error' : undefined} className={fieldClass} />{errors.studentId && <p id="registration-id-error" role="alert" className="mt-1 text-xs text-red-500">{errors.studentId}</p>}</div>
        <div><label htmlFor="registration-message" className="mb-1.5 block text-sm font-medium">Additional message <span className="font-normal text-mute">(optional)</span></label><textarea id="registration-message" rows="3" value={form.message} onChange={(eventChange) => updateField('message', eventChange.target.value)} className={`${fieldClass} resize-y`} /></div>
        {formError && <p role="alert" className="rounded-xl border border-line bg-tint px-3.5 py-2.5 text-sm text-mute">{formError}</p>}
        <div className="flex flex-wrap justify-end gap-2 border-t border-line pt-4"><button type="button" onClick={onClose} className="rounded-xl border border-line bg-tint px-4 py-2.5 text-sm font-semibold text-ink">Cancel</button><button type="submit" className="rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white hover:bg-spec-dark">Submit registration</button></div>
      </form>
    </section>
  </div>
}
