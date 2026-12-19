import Button from '@/components/common/Button'
import Photo from '@/components/common/Photo'
import { useSeo } from '@/hooks/useSeo'

export default function NotFound({ title = 'This room does not exist', text = 'The page may have moved, or the address has a typo.' }) {
  useSeo({ title: 'Page not found', noindex: true })
  return (
    <div className="on-dark relative flex min-h-svh items-center bg-charcoal text-ivory">
      <Photo dark name="obsidian-arch" alt="" className="!absolute inset-0" imgClassName="object-[80%_50%] opacity-60" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-charcoal to-charcoal/30" />
      <div className="shell relative py-32">
        <h1 className="display-xl max-w-[14ch]">{title}</h1>
        <p className="mt-6 max-w-[34rem] text-lg text-ivory/85">{text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button to="/projects">See all projects</Button>
          <Button to="/" variant="ghost">Go to the home page</Button>
        </div>
      </div>
    </div>
  )
}
