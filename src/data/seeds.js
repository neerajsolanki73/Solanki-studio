import { toDateKey } from '@/utils/format'
import { projects } from './projects'
import { services } from './services'
import { testimonials } from './testimonials'

/*
 * Starting content of the demo database (see utils/store.js). Records marked `sample`
 * exist so the dashboards have something to show. Dates are relative to today.
 */
const DAY = 86_400_000
const ago = (days) => new Date(Date.now() - days * DAY).toISOString()
const weekdayFromNow = (days) => {
  const d = new Date(Date.now() + days * DAY)
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + (days < 0 ? -1 : 1))
  return toDateKey(d)
}

const people = [
  ['Olivia Brandt', 'olivia@example.com', 'Germany', 'Berlin'],
  ['Arjun Mehta', 'arjun@example.com', 'India', 'Mumbai'],
  ['Layla Haddad', 'layla@example.com', 'United Arab Emirates', 'Dubai'],
  ['Thomas Reed', 'thomas@example.com', 'United States', 'Austin'],
  ['Sophie Laurent', 'sophie@example.com', 'France', 'Lyon'],
  ['Ethan Clarke', 'ethan@example.com', 'United Kingdom', 'Bath'],
]

const inquiry = (n, days, projectType, budget, status) => {
  const [name, email, , location] = people[n]
  return {
    id: `sample-inq-${days}`,
    reference: `LUM-S${100 + days}`,
    sample: true,
    name,
    email,
    phone: '+1 212 555 0100',
    projectType,
    location,
    budget,
    timeline: '3 to 6 months',
    message: 'We would like to talk about a project and understand the first steps.',
    status,
    createdAt: ago(days),
  }
}

const booking = (n, days, inDays, time, projectType, status, extra = {}) => {
  const [name, email, country, location] = people[n]
  return {
    id: `sample-bkg-${days}`,
    reference: `LB-S${200 + days}`,
    sample: true,
    name,
    email,
    phone: '+1 212 555 0100',
    country,
    location,
    projectType,
    area: 1200,
    areaUnit: 'sq ft',
    budget: '$100k to $250k',
    style: 'Contemporary',
    description: 'First consultation about the layout and lighting.',
    date: weekdayFromNow(inDays),
    time,
    status,
    createdAt: ago(days),
    ...extra,
  }
}

// Demo logins, shown on the login page. They protect nothing real.
export const DEMO_ACCOUNTS = {
  admin: { email: 'admin@solanki.demo', password: 'Admin#2026' },
  client: { email: 'client@solanki.demo', password: 'Client#2026' },
}

export const stages = ['Brief and survey', 'Concept', 'Design development', 'Making and ordering', 'On site', 'Handover']

export const seeds = {
  projects: () => projects,
  services: () => services,
  testimonials: () => testimonials,
  subscribers: () => [],
  inquiries: () => [
    inquiry(0, 2, 'Residential interior', '$100k to $250k', 'New'),
    inquiry(1, 4, 'Turnkey project', '$250k to $750k', 'New'),
    inquiry(2, 9, 'Architecture or new build', 'Above $2m', 'Contacted'),
    inquiry(3, 12, 'Commercial interior', '$250k to $750k', 'Qualified'),
    inquiry(4, 17, 'Residential interior', 'Under $100k', 'Contacted'),
    inquiry(5, 24, 'Furniture and styling', 'Under $100k', 'Closed'),
    inquiry(1, 25, 'Residential interior', '$100k to $250k', 'Qualified'),
    inquiry(3, 33, 'Hospitality', '$750k to $2m', 'Closed'),
    inquiry(0, 38, 'Space planning', 'Under $100k', 'Closed'),
    inquiry(2, 47, 'Residential interior', '$250k to $750k', 'Closed'),
  ],
  bookings: () => [
    booking(0, 1, 4, '10:30', 'Residential interior', 'Requested'),
    booking(2, 3, 6, '14:00', 'Architecture or new build', 'Confirmed'),
    booking(0, 5, 12, '12:00', 'Residential interior', 'Confirmed', { userId: 'user-client', name: 'Demo Client', email: DEMO_ACCOUNTS.client.email }),
    booking(4, 8, 9, '09:00', 'Furniture and styling', 'Confirmed'),
    booking(3, 16, -6, '12:00', 'Commercial interior', 'Completed'),
    booking(5, 30, -20, '15:30', 'Residential interior', 'Cancelled'),
  ],
  users: () => [
    { id: 'user-admin', role: 'admin', name: 'Studio Admin', email: DEMO_ACCOUNTS.admin.email, phone: '', country: 'United States', active: true, demoPassword: DEMO_ACCOUNTS.admin.password, createdAt: ago(200) },
    { id: 'user-client', role: 'client', name: 'Demo Client', email: DEMO_ACCOUNTS.client.email, phone: '+1 212 555 0100', country: 'United States', active: true, demoPassword: DEMO_ACCOUNTS.client.password, createdAt: ago(90) },
  ],
  clientProjects: () => [
    {
      id: 'cp-1',
      clientId: 'user-client',
      sample: true,
      title: 'Riverside Apartment',
      location: 'New York, USA',
      cover: 'london-after',
      stage: 'Design development',
      status: 'Active',
      startedAt: ago(84),
      createdAt: ago(84),
      approvals: [
        { id: 'a1', title: 'Floor plan, revision C', status: 'Approved', date: ago(40) },
        { id: 'a2', title: 'Living room material board', status: 'Waiting', date: ago(5) },
        { id: 'a3', title: 'Kitchen joinery drawings', status: 'Waiting', date: ago(2) },
      ],
    },
  ],
  notifications: () => [
    { id: 'n1', userId: 'user-client', text: 'Kitchen joinery drawings are ready for your review.', read: false, createdAt: ago(2) },
    { id: 'n2', userId: 'user-client', text: 'Riverside Apartment moved to Design development.', read: true, createdAt: ago(21) },
  ],
}
