import { db, newReference } from './store'

/** Optional delivery to a real endpoint. Without one, records stay in this browser. */
async function deliver(type, record) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT
  if (!endpoint) return new Promise((resolve) => setTimeout(resolve, 700)) // demo: show the sending state
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ type, ...record }),
  })
  if (!res.ok) throw new Error('The studio could not be reached. Please try again.')
}

export async function submitInquiry(values) {
  const record = { ...values, reference: newReference('LUM'), status: 'New' }
  await deliver('inquiry', record)
  return db.create('inquiries', record)
}

export const isTaken = (bookings, date, time) => bookings.some((b) => b.date === date && b.time === time && b.status !== 'Cancelled')

const assertFree = ({ date, time }) => {
  if (isTaken(db.list('bookings'), date, time)) {
    throw Object.assign(new Error('That time has just been taken. Please choose another one.'), { field: 'time' })
  }
}

export async function submitBooking(values, userId) {
  const record = { ...values, area: Number(values.area), userId, reference: newReference('LB'), status: 'Requested' }
  assertFree(values)
  await deliver('booking', record)
  assertFree(values) // another tab may have booked it while we were sending
  return db.create('bookings', record)
}
