import Button from '@/components/common/Button'
import Logo from '@/components/layout/Logo'

/** Shown when a page fails to load or crashes, for example after losing the connection. */
export default function ErrorPage() {
  return (
    <main className="shell flex min-h-svh flex-col items-start justify-center py-16">
      <Logo />
      <h1 className="display-lg mt-12 max-w-[18ch]">This page did not load</h1>
      <p className="mt-5 max-w-[34rem] text-lg text-ash">Check your connection, then reload the page.</p>
      <Button className="mt-9" onClick={() => window.location.reload()}>Reload the page</Button>
    </main>
  )
}
