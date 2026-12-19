import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import Photo from '@/components/common/Photo'

export default function ProjectCard({ project, sizes, imageClassName = 'aspect-[4/3]' }) {
  return (
    <Link to={`/projects/${project.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-lg">
        <Photo name={project.cover} alt="" sizes={sizes} className={imageClassName} imgClassName="group-hover:scale-[1.045]" />
        <span aria-hidden="true" className="absolute inset-0 bg-[#171512]/0 transition-colors duration-500 group-hover:bg-[#171512]/25" />
        <span className="absolute top-4 left-4 rounded-full bg-[#171512]/80 px-3.5 py-1.5 text-sm text-[#f7f3ed]">{project.category}</span>
        <span className="absolute right-4 bottom-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 text-[0.9375rem] font-medium text-ink transition-[background-color,translate] duration-500 ease-studio group-hover:-translate-y-1 group-hover:bg-[#dabb86]">
          View Project <ArrowRight className="size-4" strokeWidth={1.7} aria-hidden="true" />
        </span>
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-6">
        <h3 className="display-md transition-colors duration-500 group-hover:text-bronze-deep">{project.title}</h3>
        <span className="text-[0.9375rem] text-ash tabular-nums">{project.year}</span>
      </div>
      <p className="mt-1 flex items-center gap-1.5 text-[0.9375rem]"><MapPin className="size-4 shrink-0 text-bronze-deep" strokeWidth={1.6} aria-hidden="true" />{project.location}</p>
      <p className="mt-2 max-w-[38rem] text-[0.9375rem] text-ash">{project.summary}</p>
    </Link>
  )
}
