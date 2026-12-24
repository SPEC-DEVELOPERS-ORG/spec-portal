import { getEventRegistrationConfig } from './eventRegistrationSamples.js'

export const REGISTRATION_STORAGE_KEY = 'spec_sample_event_registrations_v1'

export function getMemberKey(user) {
  return `current-member:${String(user?.id || user?.studentId || user?.email || user?.name || 'anonymous')}`
}

export function getMyRegisteredEvents(events, memberKey, registrations) {
  const registeredEventIds = new Set(
    registrations
      .filter((registration) => registration.memberKey === memberKey && registration.status !== 'cancelled')
      .map((registration) => registration.eventId)
  )
  return events.filter((event) => registeredEventIds.has(event.id))
}

export function loadRegistrations(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(REGISTRATION_STORAGE_KEY)
    const records = raw ? JSON.parse(raw) : []
    return Array.isArray(records) ? records : []
  } catch {
    return []
  }
}

export function saveRegistrations(registrations, storage = globalThis.localStorage) {
  if (!storage) throw new Error('Browser storage is unavailable. Your registration was not saved.')
  try {
    storage.setItem(REGISTRATION_STORAGE_KEY, JSON.stringify(registrations))
  } catch {
    throw new Error('Could not save your sample registration in this browser.')
  }
}

export function validateRegistration(form) {
  const errors = {}
  if (!form.fullName?.trim()) errors.fullName = 'Enter your full name.'
  if (!form.email?.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email address.'
  if (!form.studentId?.trim()) errors.studentId = 'Enter your student ID.'
  return errors
}

function isPast(value, now) {
  if (!value) return false
  const date = new Date(value)
  return !Number.isNaN(date.getTime()) && date < now
}

export function getRegistrationState(event, memberKey, registrations, now = new Date()) {
  const config = getEventRegistrationConfig(event.id)
  const mine = registrations.find((item) => item.eventId === event.id && item.memberKey === memberKey && item.status !== 'cancelled')
  const activeCount = config.initialRegistrations.filter((item) => item.status !== 'cancelled').length + registrations.filter((item) => item.eventId === event.id && item.status !== 'cancelled').length
  const deadlinePassed = isPast(config.registrationDeadline, now)
  const eventPassed = event.date ? isPast(`${event.date}T23:59:59`, now) : false
  const full = activeCount >= config.capacity
  const status = mine
    ? mine.status === 'pending' ? 'Pending' : 'Registered'
    : deadlinePassed || eventPassed ? 'Registration Closed'
      : full ? 'Full' : 'Register'

  return {
    status,
    registration: mine || null,
    capacity: config.capacity,
    registeredCount: activeCount,
    spotsRemaining: Math.max(0, config.capacity - activeCount),
    canCancel: Boolean(mine && config.cancellationAllowed),
    requiresApproval: config.requiresApproval,
    cancellationAllowed: config.cancellationAllowed,
  }
}

export function submitSampleRegistration(event, memberKey, form, registrations, now = new Date()) {
  const errors = validateRegistration(form)
  if (Object.keys(errors).length) return { errors }

  const state = getRegistrationState(event, memberKey, registrations, now)
  if (state.registration) return { message: 'You are already registered for this event.' }
  if (state.status !== 'Register') return { message: state.status === 'Full' ? 'This event is full.' : 'Registration is closed for this event.' }

  const config = getEventRegistrationConfig(event.id)
  const registration = {
    id: `registration-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    eventId: event.id,
    memberKey,
    fullName: form.fullName.trim(),
    email: form.email.trim(),
    studentId: form.studentId.trim(),
    message: form.message?.trim() || '',
    status: config.requiresApproval ? 'pending' : 'registered',
    createdAt: now.toISOString(),
  }
  return { registration, registrations: [...registrations, registration] }
}

export function cancelSampleRegistration(event, memberKey, registrations) {
  const state = getRegistrationState(event, memberKey, registrations)
  if (!state.registration) return { message: 'No active registration was found.' }
  if (!state.cancellationAllowed) return { message: 'Cancellation is not available for this event.' }
  return {
    registrations: registrations.filter((item) => !(item.eventId === event.id && item.memberKey === memberKey && item.status !== 'cancelled')),
  }
}
