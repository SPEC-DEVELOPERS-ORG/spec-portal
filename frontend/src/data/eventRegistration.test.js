import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  cancelSampleRegistration,
  getRegistrationState,
  getMyRegisteredEvents,
  loadRegistrations,
  REGISTRATION_STORAGE_KEY,
  saveRegistrations,
  submitSampleRegistration,
  validateRegistration,
} from './eventRegistration.js'

const now = new Date('2026-12-24T12:00:00')
const memberKey = 'sample-current-member'
const form = { fullName: 'Alex Member', email: 'alex@example.org', studentId: 'S123456', message: 'Looking forward to it.' }
const openEvent = { id: 'dev-e2', date: '2026-12-27' }
const otherEvent = { id: 'cb-e2', date: '2027-01-14' }

test('All Events keeps the full list and My Registrations is member-scoped', () => {
  const events = [openEvent, otherEvent]
  const registrations = [
    { eventId: 'dev-e2', memberKey, status: 'registered' },
    { eventId: 'cb-e2', memberKey: 'another-member', status: 'pending' },
  ]
  assert.equal(events.length, 2)
  assert.deepEqual(getMyRegisteredEvents(events, memberKey, registrations), [openEvent])
  assert.deepEqual(getMyRegisteredEvents(events, 'another-member', registrations), [otherEvent])
})

test('validates required fields and email format', () => {
  assert.deepEqual(validateRegistration({ fullName: '', email: 'not-an-email', studentId: '' }), {
    fullName: 'Enter your full name.',
    email: 'Enter a valid email address.',
    studentId: 'Enter your student ID.',
  })
  assert.deepEqual(validateRegistration(form), {})
})

test('submits a registration, updates capacity, and prevents duplicates', () => {
  const result = submitSampleRegistration(openEvent, memberKey, form, [], now)
  assert.equal(result.registration.status, 'registered')
  assert.equal(getRegistrationState(openEvent, memberKey, result.registrations, now).status, 'Registered')
  assert.equal(getRegistrationState(openEvent, memberKey, result.registrations, now).registeredCount, 8)
  assert.equal(submitSampleRegistration(openEvent, memberKey, form, result.registrations, now).message, 'You are already registered for this event.')
})

test('returns Full and Registration Closed for unavailable sample events', () => {
  assert.equal(getRegistrationState({ id: 'cp-e2', date: '2027-01-10' }, memberKey, [], now).status, 'Full')
  assert.equal(getRegistrationState({ id: 'dev-e3', date: '2027-01-08' }, memberKey, [], now).status, 'Registration Closed')
})

test('approval-required events return Pending', () => {
  const result = submitSampleRegistration({ id: 'cb-e2', date: '2027-01-14' }, memberKey, form, [], now)
  assert.equal(result.registration.status, 'pending')
  assert.equal(getRegistrationState({ id: 'cb-e2', date: '2027-01-14' }, memberKey, result.registrations, now).status, 'Pending')
})

test('cancellation frees a place and clears the member status', () => {
  const result = submitSampleRegistration(openEvent, memberKey, form, [], now)
  const cancelled = cancelSampleRegistration(openEvent, memberKey, result.registrations)
  assert.equal(cancelled.registrations.length, 0)
  assert.equal(getRegistrationState(openEvent, memberKey, cancelled.registrations, now).status, 'Register')
  assert.equal(getRegistrationState(openEvent, memberKey, cancelled.registrations, now).registeredCount, 7)
  assert.deepEqual(getMyRegisteredEvents([openEvent], memberKey, cancelled.registrations), [])
})

test('registration data persists and restores after reload', () => {
  const records = submitSampleRegistration(openEvent, memberKey, form, [], now).registrations
  const values = new Map()
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  }
  saveRegistrations(records, storage)
  assert.equal(values.has(REGISTRATION_STORAGE_KEY), true)
  const restored = loadRegistrations(storage)
  assert.deepEqual(restored, records)
  assert.equal(getRegistrationState(openEvent, memberKey, restored, now).status, 'Registered')
})
