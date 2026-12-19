import ProjectCard from '@/components/projects/ProjectCard'
import { Reveal } from '@/components/common/Reveal'

// Column spans for each pair of projects. Both cards in a row share one height,
// so the captions always line up however the list is filtered.
const PAIRS = [[7, 5], [5, 7], [6, 6]]
const SPAN = { 5: 'md:col-span-5', 6: 'md:col-span-6', 7: 'md:col-span-7', 12: 'md:col-span-12' }

const spanFor = (index, total) => {
  const isLoneLast = index === total - 1 && total % 2 === 1
  return isLoneLast ? 12 : PAIRS[Math.floor(index / 2) % PAIRS.length][index % 2]
}

export default function ProjectGrid({ projects }) {
  return (
    <ul className="grid gap-x-[clamp(1.25rem,2.5vw,2.5rem)] gap-y-12 md:grid-cols-12 md:gap-y-20">
      {projects.map((project, i) => {
        const span = spanFor(i, projects.length)
        return (
          <Reveal as="li" key={project.id} delay={span === 12 ? 0 : (i % 2) * 0.1} className={SPAN[span]}>
            <ProjectCard
              project={project}
              sizes={`(min-width: 48rem) ${Math.round((span / 12) * 100)}vw, 100vw`}
              imageClassName={`aspect-[4/3] md:aspect-auto ${span === 12 ? 'md:h-[clamp(22rem,44vw,44rem)]' : 'md:h-[clamp(18rem,36vw,36rem)]'}`}
            />
          </Reveal>
        )
      })}
    </ul>
  )
}
