import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check, FolderOpen } from 'lucide-react'
import Button from '@/components/common/Button'
import Field from '@/components/common/Field'
import Modal, { ConfirmDialog } from '@/components/common/Modal'
import Photo from '@/components/common/Photo'
import { Empty, Panel, Sample, StatusBadge } from '@/components/dashboard/parts'
import { useFeedback } from '@/components/dashboard/useFeedback'
import { stages } from '@/data/seeds'
import { formatDate, formatDay, formatTime, toDateKey } from '@/utils/format'
import { countries, profileSchema } from '@/utils/schemas'
import { db } from '@/utils/store'

const isUpcoming = (b) => b.date >= toDateKey(new Date()) && ['Requested', 'Confirmed'].includes(b.status)

function Timeline({ stage }) {
  const current = stages.indexOf(stage)
  return (
    <ol>
      {stages.map((name, i) => {
        const done = i < current
        const now = i === current
        return (
          <li key={name} aria-current={now ? 'step' : undefined} className="relative flex gap-4 pb-6 last:pb-0">
            {i < stages.length - 1 && <span aria-hidden="true" className={`absolute top-7 bottom-0 left-3.5 w-px ${done ? 'bg-gold' : 'bg-charcoal/20'}`} />}
            <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full ${done ? 'bg-gold text-ink' : now ? 'border-2 border-gold' : 'border border-charcoal/30'}`}>{done && <Check className="size-4" strokeWidth={2.2} />}{now && <span className="size-2.5 rounded-full bg-gold" />}</span>
            <span className={now ? 'font-medium' : done ? '' : 'text-ash'}>{name}<span className="block text-sm font-normal text-ash">{done ? 'Finished' : now ? 'In progress' : 'Coming up'}</span></span>
          </li>
        )
      })}
    </ol>
  )
}

function ProjectPanel({ project }) {
  const step = stages.indexOf(project.stage) + 1
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <Panel>
        <Photo name={project.cover} alt="" sizes="(min-width: 80rem) 50vw, 100vw" className="aspect-[16/9] rounded-lg" />
        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="display-md">{project.title}</h2>
            <p className="mt-1 flex items-center gap-2 text-ash">{project.location} {project.sample && <Sample />}</p>
          </div>
          <StatusBadge status={project.status} />
        </div>
        <div className="mt-6 flex justify-between text-[0.9375rem]"><span>Progress</span><span className="tabular-nums">Phase {step} of {stages.length}</span></div>
        <div role="progressbar" aria-label={`Progress of ${project.title}`} aria-valuemin={0} aria-valuemax={stages.length} aria-valuenow={step} aria-valuetext={`Phase ${step} of ${stages.length}: ${project.stage}`} className="mt-2 flex gap-1">
          {stages.map((s, i) => <span key={s} className={`h-2 flex-1 rounded-full ${i < step ? 'bg-gold' : 'bg-charcoal/12'}`} />)}
        </div>
        {project.startedAt && <p className="mt-4 text-sm text-ash">Started {formatDate(project.startedAt)}</p>}
      </Panel>
      <Panel title="Timeline"><Timeline stage={project.stage} /></Panel>
    </div>
  )
}

export function Overview({ user, projects, bookings, waiting }) {
  const next = bookings.filter(isUpcoming).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0]
  return (
    <div className="space-y-6">
      <p className="text-lg">Welcome, {user.name.split(' ')[0]}.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="Next consultation">
          {next ? (
            <div className="flex flex-wrap items-center justify-between gap-3"><p>{formatDay(next.date)}<span className="block text-ash">{formatTime(next.time)}, New York time</span></p><StatusBadge status={next.status} /></div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-ash">Nothing is planned.</p><Button to="/booking" size="sm">Book a Consultation</Button></div>
          )}
        </Panel>
        <Panel title="Designs to approve">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={waiting ? '' : 'text-ash'}>{waiting ? `${waiting} ${waiting === 1 ? 'design is' : 'designs are'} waiting for you.` : 'Nothing is waiting for you.'}</p>
            {waiting > 0 && <Button to="/account/approvals" size="sm">Review designs</Button>}
          </div>
        </Panel>
      </div>
      {projects.length ? projects.map((p) => <ProjectPanel key={p.id} project={p} />) : (
        <Empty title="Your project will appear here">The studio adds it after your first consultation. <Link to="/booking" className="underline underline-offset-4">Book a consultation</Link> to begin.</Empty>
      )}
    </div>
  )
}

export function Approvals({ projects }) {
  const save = useFeedback()
  const [asking, setAsking] = useState(null)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const items = projects.flatMap((project) => (project.approvals ?? []).map((item) => ({ project, item })))

  const answer = ({ project, item }, changes, message) =>
    save(() => db.update('clientProjects', project.id, { approvals: project.approvals.map((a) => (a.id === item.id ? { ...a, ...changes, date: new Date().toISOString() } : a)) }), message)
  const sendChanges = (e) => {
    e.preventDefault()
    if (comment.trim().length < 5) return setError('Tell us what you would like to change.')
    if (answer(asking, { status: 'Changes requested', comment: comment.trim() }, 'Your comment was sent')) setAsking(null)
  }

  if (!items.length) return <Empty title="No designs yet">Plans, material boards and drawings appear here when they are ready for your review.</Empty>
  return (
    <>
      <ul className="space-y-4">
        {items.map(({ project, item }) => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-charcoal/12 bg-surface p-5">
            <div className="min-w-0">
              <h2 className="!font-sans text-lg !font-medium">{item.title}</h2>
              <p className="text-sm text-ash">{project.title}, {formatDate(item.date)}</p>
              {item.comment && <p className="mt-2 text-[0.9375rem]">Your comment: {item.comment}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {item.status === 'Waiting' ? (
                <>
                  <Button size="sm" onClick={() => answer({ project, item }, { status: 'Approved' }, 'Design approved')}>Approve<span className="sr-only"> {item.title}</span></Button>
                  <Button size="sm" variant="outline" onClick={() => { setAsking({ project, item }); setComment(''); setError('') }}>Request changes<span className="sr-only"> to {item.title}</span></Button>
                </>
              ) : <StatusBadge status={item.status} />}
            </div>
          </li>
        ))}
      </ul>
      {asking && (
        <Modal title={`Changes to ${asking.item.title}`} width="max-w-lg" onClose={() => setAsking(null)}>
          <form noValidate onSubmit={sendChanges}>
            <Field as="textarea" rows={5} label="What should be different?" value={comment} onChange={(e) => setComment(e.target.value)} error={error} />
            <div className="mt-6 flex justify-end gap-3"><Button variant="outline" size="sm" onClick={() => setAsking(null)}>Cancel</Button><Button type="submit" size="sm">Send</Button></div>
          </form>
        </Modal>
      )}
    </>
  )
}

export function Consultations({ bookings }) {
  const save = useFeedback()
  const [cancelling, setCancelling] = useState(null)
  const list = [...bookings].sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
  return (
    <>
      <div className="mb-6 flex justify-end"><Button to="/booking" size="sm" arrow>Book a Consultation</Button></div>
      {list.length ? (
        <ul className="space-y-4">
          {list.map((b) => (
            <li key={b.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-charcoal/12 bg-surface p-5">
              <div>
                <h2 className="!font-sans text-lg !font-medium">{formatDay(b.date)}</h2>
                <p className="text-ash">{formatTime(b.time)}, New York time. {b.projectType}</p>
                <p className="mt-1 text-sm text-ash tabular-nums">Reference {b.reference}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={b.status} />
                {isUpcoming(b) && <Button variant="outline" size="sm" onClick={() => setCancelling(b)}>Cancel<span className="sr-only"> consultation on {formatDay(b.date)}</span></Button>}
              </div>
            </li>
          ))}
        </ul>
      ) : <Empty title="No consultations yet">Requests you send while logged in appear here with their status.</Empty>}
      {cancelling && (
        <ConfirmDialog
          title="Cancel this consultation?"
          text={`${formatDay(cancelling.date)} at ${formatTime(cancelling.time)}. The time becomes free for someone else.`}
          action="Cancel consultation"
          onClose={() => setCancelling(null)}
          onConfirm={() => {
            save(() => db.update('bookings', cancelling.id, { status: 'Cancelled' }), 'Consultation cancelled')
            setCancelling(null)
          }}
        />
      )}
    </>
  )
}

export function Files() {
  return (
    <Empty title="File sharing is not connected">
      <FolderOpen className="mx-auto my-4 size-9 text-bronze-deep" strokeWidth={1.2} aria-hidden="true" />
      Plans and drawings will be shared here once the portal runs on a server with file storage. This demo has none.
    </Empty>
  )
}

export function Notifications({ notifications }) {
  const save = useFeedback()
  const unread = notifications.filter((n) => !n.read)
  if (!notifications.length) return <Empty title="No notifications">News about your project and consultations appears here.</Empty>
  return (
    <>
      {unread.length > 0 && <div className="mb-5 flex justify-end"><Button variant="outline" size="sm" onClick={() => save(() => unread.forEach((n) => db.update('notifications', n.id, { read: true })), 'All marked as read')}>Mark all as read</Button></div>}
      <ul className="divide-y divide-charcoal/12 rounded-lg border border-charcoal/12 bg-surface">
        {[...notifications].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((n) => (
          <li key={n.id} className="flex items-start gap-4 p-5">
            <span aria-hidden="true" className={`mt-2 size-2.5 shrink-0 rounded-full ${n.read ? 'bg-charcoal/15' : 'bg-gold'}`} />
            <span className={n.read ? 'text-ash' : ''}>{!n.read && <span className="sr-only">New: </span>}{n.text}<span className="block text-sm text-ash">{formatDate(n.createdAt)}</span></span>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Profile({ user }) {
  const save = useFeedback()
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(profileSchema), defaultValues: { name: user.name, phone: user.phone, country: user.country } })
  return (
    <Panel className="max-w-2xl">
      <form noValidate onSubmit={handleSubmit((values) => save(() => db.update('users', user.id, values), 'Profile saved'))} className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" autoComplete="name" error={errors.name} {...register('name')} />
        <Field label="Email" value={user.email} readOnly hint="Used to log in. It cannot be changed here." />
        <Field label="Phone number" type="tel" autoComplete="tel" error={errors.phone} {...register('phone')} />
        <Field as="select" label="Country" placeholder="Choose a country" options={countries} error={errors.country} {...register('country')} />
        <div className="sm:col-span-2"><Button type="submit">Save profile</Button></div>
      </form>
    </Panel>
  )
}
