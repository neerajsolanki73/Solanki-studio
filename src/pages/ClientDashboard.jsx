import { Navigate, useParams } from 'react-router-dom'
import { Bell, CalendarDays, ClipboardCheck, FolderOpen, House, UserRound } from 'lucide-react'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { Approvals, Consultations, Files, Notifications, Overview, Profile } from '@/components/dashboard/clientSections'
import { useAuth } from '@/context/AuthContext'
import { useSeo } from '@/hooks/useSeo'
import { useCollection } from '@/utils/store'

export default function ClientDashboard() {
  const { section = '' } = useParams()
  const { user } = useAuth()
  const projects = useCollection('clientProjects').filter((p) => p.clientId === user.id)
  const bookings = useCollection('bookings').filter((b) => b.userId === user.id)
  const notifications = useCollection('notifications').filter((n) => n.userId === user.id)
  const waiting = projects.flatMap((p) => p.approvals ?? []).filter((a) => a.status === 'Waiting').length

  const sections = [
    { id: '', label: 'My project', icon: House, Content: Overview },
    { id: 'approvals', label: 'Design approvals', icon: ClipboardCheck, count: waiting, Content: Approvals },
    { id: 'bookings', label: 'Consultations', icon: CalendarDays, Content: Consultations },
    { id: 'files', label: 'Files', icon: FolderOpen, Content: Files },
    { id: 'notifications', label: 'Notifications', icon: Bell, count: notifications.filter((n) => !n.read).length, Content: Notifications },
    { id: 'profile', label: 'Profile', icon: UserRound, Content: Profile },
  ]
  const current = sections.find((s) => s.id === section)
  useSeo({ title: current ? `${current.label}, Client Portal` : 'Client Portal', noindex: true })
  if (!current) return <Navigate to="/account" replace />

  return (
    <DashboardShell sections={sections} base="/account" title={current.label}>
      <current.Content user={user} projects={projects} bookings={bookings} notifications={notifications} waiting={waiting} />
    </DashboardShell>
  )
}
