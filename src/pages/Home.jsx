import ClientsBand from '@/components/home/ClientsBand'
import ExperienceRow from '@/components/home/ExperienceRow'
import Hero from '@/components/home/Hero'
import IconStrip from '@/components/home/IconStrip'
import ProjectsBand from '@/components/home/ProjectsBand'
import ServiceShowcase from '@/components/services/ServiceShowcase'
import { useSeo } from '@/hooks/useSeo'

export default function Home() {
  useSeo({})
  return (
    <>
      <Hero />
      <IconStrip />
      <ExperienceRow />
      <ServiceShowcase />
      <ProjectsBand />
      <ClientsBand />
    </>
  )
}
