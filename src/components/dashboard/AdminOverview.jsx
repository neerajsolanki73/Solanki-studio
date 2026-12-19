import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '@/components/common/Button'
import { BarList, ColumnChart } from '@/components/dashboard/Charts'
import { ConfirmDialog } from '@/components/common/Modal'
import { Panel, StatTile, StatusBadge } from '@/components/dashboard/parts'
import { useFeedback } from '@/components/dashboard/useFeedback'
import { formatDate, formatDay, formatTime, toDateKey } from '@/utils/format'
import { db, useCollection } from '@/utils/store'

const DAY = 86_400_000
const WEEKS = 8

function byWeek(records) {
  const now = Date.now()
  return Array.from({ length: WEEKS }, (_, i) => {
    const end = now - (WEEKS - 1 - i) * 7 * DAY
    const start = end - 7 * DAY
    const label = new Date(start + DAY).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
    return { label, full: `Week from ${label}`, value: records.filter((r) => Date.parse(r.createdAt) > start && Date.parse(r.createdAt) <= end).length }
  })
}

function byType(records) {
  const counts = {}
  for (const r of records) counts[r.projectType] = (counts[r.projectType] ?? 0) + 1
  return Object.entries(counts).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value)
}

export default function AdminOverview() {
  const save = useFeedback()
  const [confirm, setConfirm] = useState(false)
  const inquiries = useCollection('inquiries')
  const bookings = useCollection('bookings')
  const active = useCollection('clientProjects').filter((p) => p.status === 'Active')
  const today = toDateKey(new Date())
  const upcoming = bookings.filter((b) => b.date >= today && ['Requested', 'Confirmed'].includes(b.status)).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
  const requested = upcoming.filter((b) => b.status === 'Requested').length
  const fresh = inquiries.filter((i) => i.status === 'New')
  const recent = [...inquiries].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5)

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="New leads" value={fresh.length} note="Not contacted yet" to="/admin/inquiries" />
        <StatTile label="All inquiries" value={inquiries.length} note="From the contact form" to="/admin/inquiries" />
        <StatTile label="Upcoming bookings" value={upcoming.length} note={`${requested} to confirm`} to="/admin/bookings" />
        <StatTile label="Active projects" value={active.length} note="Visible to clients in the portal" to="/admin/client-projects" />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-2">
        <Panel title="Inquiries per week, last 8 weeks"><ColumnChart caption="Inquiries per week" data={byWeek(inquiries)} /></Panel>
        <Panel title="Inquiries by project type"><BarList caption="Inquiries by project type" data={byType(inquiries)} /></Panel>
        <Panel title="Next consultations" action={<Link to="/admin/bookings" className="link-line text-sm">All bookings</Link>}>
          {upcoming.length ? (
            <ul className="divide-y divide-charcoal/12">
              {upcoming.slice(0, 5).map((b) => (
                <li key={b.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 text-[0.9375rem]">
                  <span>{b.name}<span className="block text-sm text-ash">{formatDay(b.date, { weekday: 'short', day: 'numeric', month: 'short' })}, {formatTime(b.time)}</span></span><StatusBadge status={b.status} />
                </li>
              ))}
            </ul>
          ) : <p className="text-ash">No consultations are planned.</p>}
        </Panel>
        <Panel title="Latest inquiries" action={<Link to="/admin/inquiries" className="link-line text-sm">All inquiries</Link>}>
          {recent.length ? (
            <ul className="divide-y divide-charcoal/12">
              {recent.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 text-[0.9375rem]">
                  <span>{r.name}<span className="block text-sm text-ash">{r.projectType}, {formatDate(r.createdAt)}</span></span><StatusBadge status={r.status} />
                </li>
              ))}
            </ul>
          ) : <p className="text-ash">No inquiries yet.</p>}
        </Panel>
      </div>
      <Panel title="Demo data">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[40rem] text-[0.9375rem] text-ash">The dashboard starts with sample records. Resetting brings them back and removes everything added in this browser, including registered accounts.</p>
          <Button variant="outline" size="sm" onClick={() => setConfirm(true)}>Reset demo data</Button>
        </div>
      </Panel>
      {confirm && (
        <ConfirmDialog
          title="Reset all demo data?"
          text="Projects, services, testimonials, bookings, inquiries and accounts go back to the samples."
          action="Reset"
          onClose={() => setConfirm(false)}
          onConfirm={() => {
            save(() => db.reset(), 'Demo data restored')
            setConfirm(false)
          }}
        />
      )}
    </div>
  )
}
