import { createBrowserRouter, Outlet } from 'react-router-dom'
import Layout, { Splash, SplashExit } from '@/components/layout/Layout'
import ErrorPage from '@/pages/ErrorPage'
import RequireRole from '@/routes/RequireRole'

// The first page waits until the splash logo is fully drawn, plus a short pause to see it.
// The 4 s limit is for tabs opened in the background, where animations do not run.
let splashDone
const splash = new Promise((resolve) => {
  splashDone = resolve
  setTimeout(resolve, 4000)
})
const FirstLoad = () => <Splash onDrawn={() => setTimeout(splashDone, 300)} />
const Root = () => (
  <>
    <Outlet />
    <SplashExit />
  </>
)

// Every page is its own file, loaded when it is first opened.
const page = (load, name = 'default') => async () => {
  const [file] = await Promise.all([load(), splash])
  return { Component: file[name] }
}

export const router = createBrowserRouter([
  {
    element: <Root />,
    errorElement: <ErrorPage />,
    HydrateFallback: FirstLoad,
    children: [
      {
        element: <Layout />,
        children: [
          { path: '/', lazy: page(() => import('@/pages/Home')) },
          { path: '/projects', lazy: page(() => import('@/pages/Projects')) },
          { path: '/projects/:slug', lazy: page(() => import('@/pages/ProjectDetails')) },
          { path: '/services', lazy: page(() => import('@/pages/Services')) },
          { path: '/about', lazy: page(() => import('@/pages/About')) },
          { path: '/pricing', lazy: page(() => import('@/pages/Pricing')) },
          { path: '/calculator', lazy: page(() => import('@/pages/Calculator')) },
          { path: '/testimonials', lazy: page(() => import('@/pages/Testimonials')) },
          { path: '/contact', lazy: page(() => import('@/pages/Contact')) },
          { path: '/booking', lazy: page(() => import('@/pages/Booking')) },
          { path: '/faq', lazy: page(() => import('@/pages/Faq')) },
          { path: '/privacy', lazy: page(() => import('@/pages/Legal'), 'Privacy') },
          { path: '/terms', lazy: page(() => import('@/pages/Legal'), 'Terms') },
          { path: '/login', lazy: page(() => import('@/pages/Login')) },
          { path: '/register', lazy: page(() => import('@/pages/Register')) },
          { path: '*', lazy: page(() => import('@/pages/NotFound')) },
        ],
      },
      { element: <RequireRole role="client" />, children: [{ path: '/account/:section?', lazy: page(() => import('@/pages/ClientDashboard')) }] },
      { element: <RequireRole role="admin" />, children: [{ path: '/admin/:section?', lazy: page(() => import('@/pages/AdminDashboard')) }] },
    ],
  },
])
