import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { LoadingBar } from '@/components/layout/Layout'
import { useAuth } from '@/context/AuthContext'

export const dashboardFor = (user) => (user.role === 'admin' ? '/admin' : '/account')

/** Sends visitors to the login page, and logged-in people without the role to their own dashboard. */
export default function RequireRole({ role }) {
  const { user } = useAuth()
  const { pathname } = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />
  if (user.role !== role) return <Navigate to={dashboardFor(user)} replace />
  return (
    <>
      <LoadingBar />
      <Outlet />
    </>
  )
}
