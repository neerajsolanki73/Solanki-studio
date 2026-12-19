import { Navigate, useParams } from 'react-router-dom'
import { CalendarDays, FolderKanban, Images, Inbox, LayoutDashboard, Layers, Mail, MessageSquareQuote, Users } from 'lucide-react'
import AdminOverview from '@/components/dashboard/AdminOverview'
import CollectionManager from '@/components/dashboard/CollectionManager'
import DashboardShell from '@/components/dashboard/DashboardShell'
import * as collections from '@/components/dashboard/adminCollections'
import { useSeo } from '@/hooks/useSeo'
import { useCollection } from '@/utils/store'

export default function AdminDashboard() {
  const { section = '' } = useParams()
  const requested = useCollection('bookings').filter((b) => b.status === 'Requested').length
  const fresh = useCollection('inquiries').filter((i) => i.status === 'New').length
  const sections = [
    { id: '', label: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: CalendarDays, count: requested, config: collections.bookings },
    { id: 'inquiries', label: 'Inquiries', icon: Inbox, count: fresh, config: collections.inquiries },
    { id: 'client-projects', label: 'Client projects', icon: FolderKanban, config: collections.clientProjects },
    { id: 'projects', label: 'Portfolio', icon: Images, config: collections.projects },
    { id: 'services', label: 'Services', icon: Layers, config: collections.services },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, config: collections.testimonials },
    { id: 'clients', label: 'Client accounts', icon: Users, config: collections.accounts },
    { id: 'newsletter', label: 'Newsletter', icon: Mail, config: collections.subscribers },
  ]
  const current = sections.find((s) => s.id === section)
  useSeo({ title: current ? `${current.label}, Admin` : 'Admin', noindex: true })
  if (!current) return <Navigate to="/admin" replace />

  return (
    <DashboardShell sections={sections} base="/admin" title={current.label}>
      {current.config ? <CollectionManager key={section} config={current.config} /> : <AdminOverview />}
    </DashboardShell>
  )
}
