import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, MapPin } from 'lucide-react'
import Button from '@/components/common/Button'
import CompareSlider, { BeforeAfter } from '@/components/common/CompareSlider'
import CTASection from '@/components/common/CTASection'
import FactList from '@/components/common/FactList'
import Photo, { COVER_SIZES } from '@/components/common/Photo'
import ProjectCard from '@/components/projects/ProjectCard'
import ProjectGallery from '@/components/projects/ProjectGallery'
import { Reveal, Unveil } from '@/components/common/Reveal'
import { relatedProjects } from '@/data/projects'
import { useSeo } from '@/hooks/useSeo'
import { usePublished } from '@/utils/store'
import NotFound from './NotFound'

const ease = [0.22, 1, 0.36, 1]

export default function ProjectDetails() {
  const { slug } = useParams()
  const projects = usePublished('projects')
  const index = projects.findIndex((p) => p.slug === slug)
  return index >= 0 ? (
    <Detail project={projects[index]} projects={projects} index={index} />
  ) : (
    <NotFound title="We could not find that project" text="It may have been renamed. The full portfolio is one click away." />
  )
}

function Neighbor({ project, next }) {
  const Arrow = next ? ArrowRight : ArrowLeft
  return (
    <Link to={`/projects/${project.slug}`} className={`group flex flex-1 items-center gap-5 py-8 transition-colors hover:text-bronze-deep md:py-10 ${next ? 'flex-row-reverse text-right' : ''}`}>
      <Arrow className="size-6 shrink-0" strokeWidth={1.4} aria-hidden="true" />
      <span>
        <span className="block text-[0.9375rem] text-ash">{next ? 'Next project' : 'Previous project'}</span>
        <span className="display-md mt-1 block">{project.title}</span>
      </span>
    </Link>
  )
}

/** Projects added in the admin dashboard may leave parts empty, so every section is optional. */
function Detail({ project, projects, index }) {
  useSeo({ title: `${project.title}, ${project.location}`, description: project.summary, image: project.cover })

  const { gallery = [], requirements = [], challenges = [], materials = [], dayNight, beforeAfter } = project
  // The first interior opens the story, so the gallery holds the cover and everything else.
  const [storyPhoto = project.cover, ...rest] = gallery
  const galleryPhotos = dayNight ? rest : [project.cover, ...rest]
  const bookingLink = `/booking?project=${project.slug}`
  const at = (step) => projects[(index + step + projects.length) % projects.length]

  return (
    <article>
      <header className="on-dark relative flex h-[88svh] min-h-[34rem] items-end overflow-hidden bg-charcoal text-ivory">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }}>
          <Photo dark name={project.cover} priority sizes={COVER_SIZES} className="size-full" />
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-charcoal/95 via-charcoal/55 via-40% to-charcoal/45" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-charcoal/85 to-transparent" />
        <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.2 }} className="shell relative pb-12 md:pb-16">
          <p className="flex items-center gap-2 text-gold"><MapPin className="size-4.5" strokeWidth={1.6} aria-hidden="true" />{project.location}</p>
          <h1 className="display-xl mt-3 !text-[clamp(2.5rem,5.8vw,6rem)]">{project.title}</h1>
          <p className="mt-5 max-w-[38rem] text-lg text-ivory/90 md:text-xl">{project.summary}</p>
        </motion.div>
      </header>

      <section className="shell grid gap-x-16 gap-y-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="sr-only">Overview</h2>
            <p className="display-md max-w-[32em] !leading-[1.4]">{project.overview || project.summary}</p>
          </Reveal>
          {requirements.length > 0 && (
            <Reveal className="mt-12">
              <h2 className="!font-sans text-lg !font-medium">What the client asked for</h2>
              <ul className="mt-4 space-y-3">
                {requirements.map((r) => <li key={r} className="flex gap-3 text-lg text-ash"><Check className="mt-1.5 size-5 shrink-0 text-bronze-deep" strokeWidth={1.7} aria-hidden="true" />{r}</li>)}
              </ul>
            </Reveal>
          )}
        </div>
        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
          <FactList rows={[['Location', project.location], ['Category', project.category], ['Area', project.size], ['Year', project.year], ['Scope', project.type], ['Duration', project.duration], ['Status', project.status]]} />
          <Button to={bookingLink} arrow className="mt-8">Plan something similar</Button>
        </Reveal>
      </section>

      {dayNight && (
        <section aria-label={`${project.title} at noon and at dusk`} className="pb-20 md:shell md:pb-28">
          <CompareSlider left={{ photo: dayNight.day, label: 'Noon' }} right={{ photo: dayNight.night, label: 'Dusk' }} label={`Time of day at ${project.title}`} className="aspect-[4/3] md:aspect-[16/9] md:rounded-lg" />
        </section>
      )}
      {beforeAfter && (
        <section className="shell pb-20 md:pb-28">
          <Reveal className="mb-8"><h2 className="display-lg">Before and after</h2></Reveal>
          <BeforeAfter {...beforeAfter} className="aspect-[4/3] rounded-lg md:aspect-[16/9]" />
        </section>
      )}

      {(project.inspiration || materials.length > 0) && (
        <section className="shell grid gap-x-16 gap-y-12 pb-20 md:pb-28 lg:grid-cols-12 lg:items-center">
          <Unveil className="aspect-[4/5] max-h-[46rem] w-full overflow-hidden rounded-lg lg:col-span-6">
            <Photo name={storyPhoto} sizes="(min-width: 64rem) 70vw, 120vw" className="size-full" />
          </Unveil>
          <div className="lg:col-span-6">
            {project.inspiration && (
              <Reveal>
                <h2 className="display-lg">Design philosophy</h2>
                <p className="mt-7 max-w-[36rem] text-lg text-ash">{project.inspiration}</p>
              </Reveal>
            )}
            {materials.length > 0 && (
              <Reveal delay={0.1} className="mt-12">
                <h3 className="!font-sans text-lg !font-medium">Materials and color palette</h3>
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
                  {materials.map((m) => (
                    <li key={m.name}>
                      <span className="block h-28 rounded-lg border border-charcoal/10" style={{ backgroundColor: m.color }} />
                      <span className="mt-3 block text-[0.9375rem] leading-snug">{m.name}</span>
                      <span className="text-sm text-ash uppercase">{m.color}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {challenges.length > 0 && (
        <section className="shell pb-24 md:pb-32">
          <Reveal><h2 className="display-lg">Challenges and solutions</h2></Reveal>
          <div className="mt-10 border-t border-charcoal/15 md:mt-14">
            {challenges.map((c) => (
              <Reveal key={c.problem} className="grid gap-x-16 gap-y-5 border-b border-charcoal/15 py-9 lg:grid-cols-12 lg:py-12">
                <h3 className="display-md lg:col-span-6">{c.problem}</h3>
                <p className="max-w-[36rem] text-lg text-ash lg:col-span-5 lg:col-start-8">{c.solution}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {galleryPhotos.length > 0 && (
        <section className="bg-sand py-20 md:py-28">
          <div className="shell">
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
              <h2 className="display-lg">Gallery</h2>
              <p className="text-ash">Select a photo to enlarge it</p>
            </Reveal>
            <ProjectGallery images={galleryPhotos} title={project.title} />
          </div>
        </section>
      )}

      {projects.length > 1 && (
        <>
          <nav aria-label="More projects" className="shell">
            <div className="flex flex-col divide-charcoal/15 border-b border-charcoal/15 max-md:divide-y md:flex-row md:divide-x md:[&>*+*]:pl-10">
              <Neighbor project={at(-1)} />
              <Neighbor project={at(1)} next />
            </div>
          </nav>
          <section className="shell py-20 md:py-28">
            <Reveal><h2 className="display-lg mb-10 md:mb-14">Related projects</h2></Reveal>
            <div className="grid gap-x-[clamp(1.25rem,2.5vw,2.5rem)] gap-y-12 md:grid-cols-2">
              {relatedProjects(projects, project).map((p, i) => (
                <Reveal key={p.id} delay={i * 0.1}><ProjectCard project={p} sizes="(min-width: 48rem) 46vw, 100vw" /></Reveal>
              ))}
            </div>
          </section>
        </>
      )}

      <CTASection title={`Drawn to ${project.title}?`} text="Tell us what caught your eye. A first consultation takes forty minutes, by video or at the studio." image="loft-window" to={bookingLink} />
    </article>
  )
}
