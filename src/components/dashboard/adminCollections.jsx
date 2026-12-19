import Photo from '@/components/common/Photo'
import Stars from '@/components/common/Stars'
import { Sample, StatusBadge } from '@/components/dashboard/parts'
import { iconNames } from '@/components/services/ServiceIcon'
import { categories } from '@/data/projects'
import { stages } from '@/data/seeds'
import { formatDate, formatDay, formatTime, slugify } from '@/utils/format'
import { SLOTS } from '@/utils/schedule'
import { countries, projectTypes } from '@/utils/schemas'
import { db, newId } from '@/utils/store'
import { isTaken } from '@/utils/submit'

/* What the admin can manage, one entry per collection. See CollectionManager for the options. */

const visibility = { label: 'Visibility', options: ['Published', 'Hidden'], value: (r) => (r.published === false ? 'Hidden' : 'Published') }
const Visible = ({ record }) => <StatusBadge status={visibility.value(record)} />
const shortDay = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }

const WithPhoto = ({ photo, title, note }) => (
  <span className="flex items-center gap-3.5 text-left">
    <Photo name={photo} alt="" sizes="8rem" className="h-12 w-16 shrink-0 rounded" />
    <span className="min-w-0"><span className="block font-medium">{title}</span><span className="block text-sm text-ash">{note}</span></span>
  </span>
)
const Person = ({ record }) => (
  <span className="block text-left"><span className="flex flex-wrap items-center gap-2 font-medium">{record.name} {record.sample && <Sample />}</span><a href={`mailto:${record.email}`} className="text-sm break-all text-ash hover:underline">{record.email}</a></span>
)

/** Links are made from the title once, and stay the same when the title changes. */
const withSlug = (name) => (values, record) => {
  if (record) return values
  const base = slugify(values.title) || 'untitled'
  const taken = new Set(db.list(name).map((r) => r.slug))
  let slug = base
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`
  return { ...values, slug }
}

const notify = (userId, text) => userId && db.create('notifications', { userId, text, read: false })
const clients = () => db.list('users').filter((u) => u.role === 'client')
const clientName = (id) => clients().find((c) => c.id === id)?.name ?? 'No client'

// "First part | second part" on one line
const pair = (a, b) => ({
  format: (item) => `${item[a]} | ${item[b]}`,
  parse: (line) => {
    const [first, ...rest] = line.split('|')
    return { [a]: first.trim(), [b]: rest.join('|').trim() }
  },
  check: (list) => (list.some((item) => !item[a] || !item[b]) ? 'Separate the two parts of each line with |' : ''),
})

const slotProblem = (record, { date, time }) =>
  isTaken(db.list('bookings').filter((b) => b.id !== record.id), date, time) ? 'Another booking already uses that date and time.' : ''

export const bookings = {
  name: 'bookings',
  singular: 'Booking',
  create: false,
  title: (r) => `${r.name}, ${r.reference}`,
  search: (r) => [r.name, r.email, r.reference, r.projectType, r.location, r.country].join(' '),
  filter: { label: 'Status', options: ['Requested', 'Confirmed', 'Completed', 'Cancelled'], value: (r) => r.status },
  columns: [
    ['Client', (r) => <Person record={r} />],
    ['Date', (r) => <span className="whitespace-nowrap">{formatDay(r.date, shortDay)}<span className="block text-sm text-ash">{formatTime(r.time)}</span></span>],
    ['Project', (r) => r.projectType],
    ['Reference', (r) => <span className="tabular-nums">{r.reference}</span>],
  ],
  status: {
    options: ['Requested', 'Confirmed', 'Completed', 'Cancelled'],
    guard: (r, next) => (r.status === 'Cancelled' && next !== 'Cancelled' ? slotProblem(r, r) : ''),
  },
  fields: [
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'time', label: 'Time', type: 'select', required: true, options: SLOTS.map((s) => [s, formatTime(s)]) },
    { key: 'note', label: 'Note for the studio', type: 'textarea' },
  ],
  validate: (values, record) => {
    const problem = record.status !== 'Cancelled' && slotProblem(record, values)
    return problem ? { time: problem } : {}
  },
  onUpdated: (now, before) => {
    const when = `${formatDay(now.date)} at ${formatTime(now.time)}`
    if (now.status !== before.status) notify(now.userId, `Your consultation on ${when} is now ${now.status.toLowerCase()}.`)
    else if (now.date !== before.date || now.time !== before.time) notify(now.userId, `Your consultation moved to ${when}.`)
  },
  details: (r) => [
    ['Reference', r.reference], ['Status', r.status], ['Date', formatDay(r.date)], ['Time', `${formatTime(r.time)}, New York`], ['Email', r.email], ['Phone', r.phone], ['Country', r.country],
    ['Project type', r.projectType], ['Property location', r.location], ['Area', `${r.area} ${r.areaUnit}`], ['Budget', r.budget], ['Style', r.style], ['Description', r.description], ['Studio note', r.note], ['Received', formatDate(r.createdAt)],
  ],
}

export const inquiries = {
  name: 'inquiries',
  singular: 'Inquiry',
  create: false,
  title: (r) => `${r.name}, ${r.reference}`,
  search: (r) => [r.name, r.email, r.reference, r.projectType, r.location, r.message].join(' '),
  filter: { label: 'Status', options: ['New', 'Contacted', 'Qualified', 'Closed'], value: (r) => r.status },
  columns: [
    ['From', (r) => <Person record={r} />],
    ['Project', (r) => <span>{r.projectType}<span className="block text-sm text-ash">{r.location}</span></span>],
    ['Budget', (r) => r.budget],
    ['Received', (r) => <span className="whitespace-nowrap">{formatDate(r.createdAt)}</span>],
  ],
  status: { options: ['New', 'Contacted', 'Qualified', 'Closed'] },
  details: (r) => [['Reference', r.reference], ['Status', r.status], ['Email', r.email], ['Phone', r.phone], ['Project type', r.projectType], ['Location', r.location], ['Budget', r.budget], ['Timeline', r.timeline], ['Message', r.message], ['Received', formatDate(r.createdAt)]],
}

export const projects = {
  name: 'projects',
  singular: 'Project',
  title: (r) => r.title,
  search: (r) => [r.title, r.location, r.category, r.year, r.status].join(' '),
  filter: { label: 'Category', options: categories, value: (r) => r.category },
  columns: [
    ['Project', (r) => <WithPhoto photo={r.cover} title={r.title} note={r.location} />],
    ['Category', (r) => r.category],
    ['Year', (r) => r.year],
    ['Visibility', (r) => <Visible record={r} />],
  ],
  status: { options: ['Planning', 'In progress', 'Completed'] },
  prepare: withSlug('projects'),
  fields: [
    { key: 'title', label: 'Title', required: true },
    { key: 'category', label: 'Category', type: 'select', required: true, options: categories },
    { key: 'location', label: 'Location', required: true },
    { key: 'year', label: 'Year', type: 'number', required: true, min: 1990, max: 2100, initial: new Date().getFullYear() },
    { key: 'size', label: 'Area', hint: 'For example 320 m²' },
    { key: 'duration', label: 'Duration', hint: 'For example 14 months' },
    { key: 'type', label: 'Scope' },
    { key: 'status', label: 'Status', type: 'select', required: true, options: ['Planning', 'In progress', 'Completed'], initial: 'Completed' },
    { key: 'cover', label: 'Cover photo', type: 'photo', required: true },
    { key: 'summary', label: 'Short description', type: 'textarea', required: true },
    { key: 'overview', label: 'Overview', type: 'textarea' },
    { key: 'inspiration', label: 'Design philosophy', type: 'textarea' },
    { key: 'requirements', label: 'Client requirements', type: 'lines', hint: 'One per line' },
    { key: 'challenges', label: 'Challenges and solutions', type: 'lines', hint: 'One per line: challenge | solution', ...pair('problem', 'solution') },
    {
      key: 'materials', label: 'Materials and colors', type: 'lines', hint: 'One per line: Oiled oak | #a67c57', ...pair('name', 'color'),
      check: (list) => (list.some((m) => !m.name || !/^#[0-9a-f]{6}$/i.test(m.color)) ? 'Use one line per material, such as: Oiled oak | #a67c57' : ''),
    },
    { key: 'gallery', label: 'Gallery photos', type: 'photos' },
    { key: 'published', label: 'Show on the website', type: 'toggle', wide: true },
  ],
}

export const services = {
  name: 'services',
  singular: 'Service',
  title: (r) => r.title,
  search: (r) => [r.title, r.short, r.description].join(' '),
  filter: visibility,
  columns: [
    ['Service', (r) => <WithPhoto photo={r.image} title={r.title} note={r.timeline} />],
    ['Description', (r) => <span className="text-ash">{r.short}</span>],
    ['Visibility', (r) => <Visible record={r} />],
  ],
  prepare: withSlug('services'),
  fields: [
    { key: 'title', label: 'Title', required: true },
    { key: 'icon', label: 'Icon', type: 'select', required: true, options: iconNames, initial: 'House' },
    { key: 'short', label: 'Short description', type: 'textarea', required: true },
    { key: 'description', label: 'Full description', type: 'textarea', required: true },
    { key: 'includes', label: 'What is included', type: 'lines', hint: 'One per line' },
    { key: 'timeline', label: 'Usual timeline', required: true },
    { key: 'suits', label: 'Suits', required: true },
    { key: 'category', label: 'Related project category', type: 'select', required: true, options: categories },
    { key: 'projectType', label: 'Booking form project type', type: 'select', required: true, options: projectTypes },
    { key: 'image', label: 'Photo', type: 'photo', required: true },
    { key: 'published', label: 'Show on the website', type: 'toggle', wide: true },
  ],
}

export const testimonials = {
  name: 'testimonials',
  singular: 'Testimonial',
  title: (r) => r.name,
  search: (r) => [r.name, r.location, r.text].join(' '),
  filter: visibility,
  columns: [
    ['Client', (r) => <WithPhoto photo={r.image} title={r.name} note={r.location} />],
    ['Review', (r) => <span className="line-clamp-2 text-ash">{r.text}</span>],
    ['Rating', (r) => <Stars rating={r.rating} className="size-4" />],
    ['Visibility', (r) => <Visible record={r} />],
  ],
  prepare: (values) => ({ ...values, rating: Number(values.rating) }),
  fields: [
    { key: 'name', label: 'Client name', required: true },
    { key: 'location', label: 'Location', required: true },
    { key: 'rating', label: 'Rating', type: 'select', required: true, options: ['5', '4', '3', '2', '1'], initial: '5' },
    { key: 'project', label: 'Project' },
    { key: 'text', label: 'Review', type: 'textarea', required: true },
    { key: 'image', label: 'Portrait', type: 'photo', required: true, library: ['client-1', 'client-2', 'client-3', 'client-4', 'client-5', 'client-6'] },
    { key: 'published', label: 'Show on the website', type: 'toggle', wide: true },
  ],
}

export const clientProjects = {
  name: 'clientProjects',
  singular: 'Client project',
  title: (r) => r.title,
  search: (r) => [r.title, r.location, r.stage, clientName(r.clientId)].join(' '),
  filter: { label: 'Phase', options: stages, value: (r) => r.stage },
  columns: [
    ['Project', (r) => <WithPhoto photo={r.cover} title={r.title} note={r.location} />],
    ['Client', (r) => clientName(r.clientId)],
    ['Phase', (r) => `${stages.indexOf(r.stage) + 1} of ${stages.length}: ${r.stage}`],
    ['Approvals', (r) => `${(r.approvals ?? []).filter((a) => a.status === 'Approved').length} of ${(r.approvals ?? []).length}${(r.approvals ?? []).some((a) => a.status === 'Changes requested') ? ', changes requested' : ''}`],
  ],
  status: { options: ['Active', 'On hold', 'Completed'] },
  fields: [
    { key: 'title', label: 'Title', required: true },
    { key: 'clientId', label: 'Client', type: 'select', required: true, options: () => clients().map((c) => [c.id, c.name]) },
    { key: 'location', label: 'Location', required: true },
    { key: 'stage', label: 'Current phase', type: 'select', required: true, options: stages, initial: stages[0] },
    { key: 'status', label: 'Status', type: 'select', required: true, options: ['Active', 'On hold', 'Completed'], initial: 'Active' },
    { key: 'cover', label: 'Photo', type: 'photo', required: true },
    { key: 'approvals', label: 'Designs to approve', type: 'lines', hint: 'One per line. The client approves them in the portal.', format: (a) => a.title },
  ],
  // Keeps the client's answer when a design is already in the list.
  prepare: (values, record) => ({
    ...values,
    ...(record ? {} : { startedAt: new Date().toISOString() }),
    approvals: [...new Set(values.approvals)].map((title) => record?.approvals?.find((a) => a.title === title) ?? { id: newId(), title, status: 'Waiting', date: new Date().toISOString() }),
  }),
  onUpdated: (now, before) => {
    if (now.stage !== before.stage) notify(now.clientId, `${now.title} moved to ${now.stage}.`)
    if ((now.approvals ?? []).some((a) => !(before.approvals ?? []).some((b) => b.id === a.id))) notify(now.clientId, `New designs for ${now.title} are ready for your review.`)
  },
  details: (r) => [['Client', clientName(r.clientId)], ['Location', r.location], ['Phase', r.stage], ['Status', r.status], ['Started', r.startedAt && formatDate(r.startedAt)], ...(r.approvals ?? []).map((a) => [a.title, a.comment ? `${a.status}: ${a.comment}` : a.status])],
}

export const accounts = {
  name: 'users',
  singular: 'Account',
  only: (u) => u.role === 'client',
  create: false,
  title: (r) => r.name,
  search: (r) => [r.name, r.email, r.country].join(' '),
  filter: { label: 'Access', options: ['Active', 'Paused'], value: (r) => (r.active ? 'Active' : 'Paused') },
  columns: [
    ['Client', (r) => <Person record={r} />],
    ['Phone', (r) => <span className="whitespace-nowrap">{r.phone || 'Not given'}</span>],
    ['Country', (r) => r.country],
    ['Joined', (r) => <span className="whitespace-nowrap">{formatDate(r.createdAt)}</span>],
    ['Access', (r) => <StatusBadge status={r.active ? 'Active' : 'Paused'} />],
  ],
  fields: [
    { key: 'name', label: 'Full name', required: true },
    { key: 'phone', label: 'Phone' },
    { key: 'country', label: 'Country', type: 'select', required: true, options: countries },
    { key: 'active', label: 'Can log in', type: 'toggle' },
  ],
  onRemoved: (user) => {
    db.list('clientProjects').filter((p) => p.clientId === user.id).forEach((p) => db.remove('clientProjects', p.id))
    db.list('notifications').filter((n) => n.userId === user.id).forEach((n) => db.remove('notifications', n.id))
  },
}

export const subscribers = {
  name: 'subscribers',
  singular: 'Subscriber',
  create: false,
  title: (r) => r.email,
  search: (r) => r.email,
  columns: [['Email', (r) => r.email], ['Joined', (r) => formatDate(r.createdAt)]],
}
