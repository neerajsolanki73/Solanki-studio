import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import Photo from '@/components/common/Photo'

/** Project card with its caption on the photo, for dark sections. */
export default function ProjectTile({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="group relative block overflow-hidden rounded-lg border border-ivory/12 text-ivory focus-visible:-outline-offset-3">
      <Photo name={project.cover} alt="" sizes="(min-width: 80rem) 36vw, (min-width: 40rem) 70vw, 130vw" className="aspect-[4/5] sm:aspect-[5/6]" imgClassName="group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-charcoal via-charcoal/75 to-transparent p-4 pt-24">
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 text-sm"><MapPin className="size-4 shrink-0 fill-gold text-charcoal" strokeWidth={1.6} aria-hidden="true" />{project.location}</span>
          <span className="mt-1 block text-[1.0625rem] font-medium">{project.title}</span>
        </span>
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-ivory/80 transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
          <ArrowRight className="size-4.5" strokeWidth={1.6} />
        </span>
      </span>
    </Link>
  )
}
