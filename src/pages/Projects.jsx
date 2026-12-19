import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import Button from '@/components/common/Button'
import CTASection from '@/components/common/CTASection'
import PageHeader from '@/components/common/PageHeader'
import ProjectGrid from '@/components/projects/ProjectGrid'
import { categories, filterProjects } from '@/data/projects'
import { usePublished } from '@/utils/store'
import { useSeo } from '@/hooks/useSeo'

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('category')
  const category = categories.includes(requested) ? requested : ''
  const urlQuery = params.get('q') ?? ''

  // The router applies URL changes as low-priority updates, which would drop letters
  // from a fast typist. The input keeps its own state and the URL follows a moment later.
  const [query, setQuery] = useState(urlQuery)
  const pendingWrite = useRef(null)
  useEffect(() => {
    if (!pendingWrite.current) setQuery(urlQuery)
  }, [urlQuery])
  useEffect(() => () => clearTimeout(pendingWrite.current), [])

  const projects = usePublished('projects')
  const results = filterProjects(projects, { category, query })

  useSeo({
    title: category ? `${category} Projects` : 'Projects',
    description: 'Residential, commercial, hospitality and villa projects by SOLANKI Studio, from Mumbai to New York.',
    image: 'ironbark-dusk',
  })

  // Filters live in the URL, so a filtered view can be shared and survives going back.
  const writeUrl = (filters) => {
    clearTimeout(pendingWrite.current)
    pendingWrite.current = null
    const next = Object.fromEntries(Object.entries(filters).filter(([, value]) => value))
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const search = (value) => {
    setQuery(value)
    clearTimeout(pendingWrite.current)
    pendingWrite.current = setTimeout(() => writeUrl({ category, q: value }), 250)
  }
  const clearFilters = () => {
    setQuery('')
    writeUrl({})
  }

  return (
    <>
      <PageHeader title="A Portfolio of" accent="Excellence" image="alabastra-pool">
        <p>Homes, workplaces, hotels and villas around the world. Filter by type, or search for a city or a year.</p>
      </PageHeader>

      <section className="shell pt-10 pb-24 md:pt-14 md:pb-32" aria-label="Project portfolio">
        <div className="mb-12 flex flex-col gap-6 border-b border-charcoal/15 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div
            role="group"
            aria-label="Filter by category"
            className="-mx-5 flex gap-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
          >
            {['', ...categories].map((c) => {
              const selected = c === category
              return (
                <button
                  key={c || 'all'}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => writeUrl({ category: c, q: query })}
                  className={`relative min-h-12 py-3 whitespace-nowrap transition-colors duration-300 focus-visible:-outline-offset-2 ${selected ? 'text-charcoal' : 'text-ash hover:text-charcoal'}`}
                >
                  {c || 'All'}
                  <span className="ml-1.5 text-sm text-ash tabular-nums">{filterProjects(projects, { category: c, query }).length}</span>
                  {selected && (
                    <motion.span
                      layoutId="filter-line"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-bronze"
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              )
            })}
          </div>
          <div className="relative order-first border-b border-charcoal/35 focus-within:border-bronze lg:order-last lg:w-72 lg:border-0">
            <Search aria-hidden="true" className="absolute top-1/2 left-0 size-4.5 -translate-y-1/2 text-ash" strokeWidth={1.5} />
            <input
              type="text"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
              className="w-full bg-transparent py-3 pr-9 pl-8 placeholder:text-ash"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => search('')}
                className="absolute top-1/2 right-0 grid size-9 -translate-y-1/2 place-items-center"
              >
                <X className="size-4.5" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        <p className="sr-only" role="status">
          {results.length} {results.length === 1 ? 'project' : 'projects'} shown
        </p>

        {results.length > 0 ? (
          <motion.div key={category} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <ProjectGrid projects={results} />
          </motion.div>
        ) : (
          <div className="flex flex-col items-start rounded-lg bg-sand px-6 py-20 md:px-16 md:py-28">
            <h2 className="display-lg">No projects match your search</h2>
            <p className="mt-5 max-w-[34rem] text-lg text-ash">
              {query ? <>Nothing {category && `in ${category} `}matches “{query}”. Try a country, a city or a year such as 2024.</> : 'There is nothing in this category yet.'}
            </p>
            <Button className="mt-8" onClick={clearFilters}>Show all projects</Button>
          </div>
        )}
      </section>

      <CTASection title="Your project could start with a conversation" image="loft-living" />
    </>
  )
}
