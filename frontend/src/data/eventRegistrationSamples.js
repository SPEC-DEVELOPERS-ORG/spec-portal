// Mock registration rules and non-personal seed counts, separate from event content.
const seedRegistrations = (eventId, count, pendingCount = 0) => Array.from({ length: count }, (_, index) => ({
  id: `sample-${eventId}-registration-${index + 1}`,
  eventId,
  memberKey: `sample-member-${index + 1}`,
  status: index < pendingCount ? 'pending' : 'registered',
}))

export const eventRegistrationSamples = {
  'dev-e2': { capacity: 18, registrationDeadline: '2026-12-26T23:59:59', cancellationAllowed: true, requiresApproval: false, initialRegistrations: seedRegistrations('dev-e2', 7) },
  'dev-e3': { capacity: 12, registrationDeadline: '2026-12-20T23:59:59', cancellationAllowed: true, requiresApproval: false, initialRegistrations: seedRegistrations('dev-e3', 5) },
  'cp-e2': { capacity: 3, cancellationAllowed: true, requiresApproval: false, initialRegistrations: seedRegistrations('cp-e2', 3) },
  'cp-e3': { capacity: 18, registrationDeadline: '2027-01-15T23:59:59', cancellationAllowed: true, requiresApproval: false, initialRegistrations: seedRegistrations('cp-e3', 9) },
  'cb-e2': { capacity: 20, registrationDeadline: '2027-01-10T23:59:59', cancellationAllowed: true, requiresApproval: true, initialRegistrations: seedRegistrations('cb-e2', 5, 1) },
  'cb-e3': { capacity: 16, registrationDeadline: '2027-01-19T23:59:59', cancellationAllowed: true, requiresApproval: false, initialRegistrations: seedRegistrations('cb-e3', 4) },
}

export function getEventRegistrationConfig(eventId) {
  return eventRegistrationSamples[eventId] || {
    capacity: 24,
    registrationDeadline: null,
    cancellationAllowed: true,
    requiresApproval: false,
    initialRegistrations: [],
  }
}
