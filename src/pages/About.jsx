import CTASection from '@/components/common/CTASection'
import PageHeader from '@/components/common/PageHeader'
import Photo from '@/components/common/Photo'
import ProcessTimeline from '@/components/services/ProcessTimeline'
import { Reveal, Unveil } from '@/components/common/Reveal'
import { SampleNote } from '@/components/common/Stars'
import { achievements, experience, milestones, missionVision, principles, team } from '@/data/studio'
import { useSeo } from '@/hooks/useSeo'

export default function About() {
  useSeo({
    title: 'About the Studio',
    description: 'SOLANKI is a New York studio of architects, interior designers and makers, working in fourteen countries since 2011.',
    image: 'studio-table',
  })

  return (
    <>
      <PageHeader title="We Design Spaces That" accent="Tell Your Story." image="ivoire-hearth">
        <p>SOLANKI is a studio of architects, interior designers and makers, based in New York and working wherever the project is.</p>
      </PageHeader>

      <section className="shell grid gap-x-16 gap-y-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <Unveil className="aspect-[4/3] overflow-hidden rounded-lg lg:col-span-7">
          <Photo name="studio-table" sizes="(min-width: 64rem) 60vw, 110vw" className="size-full" />
        </Unveil>
        <div className="space-y-12 lg:col-span-5">
          {missionVision.map((m) => (
            <Reveal key={m.title}>
              <h2 className="display-lg !text-[clamp(1.8rem,2.8vw,2.6rem)]">{m.title}</h2>
              <p className="mt-4 text-lg text-ash">{m.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-14 pb-24 md:pb-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <h2 className="display-lg">How we got here</h2>
            <p className="mt-6 max-w-[32rem] text-lg text-ash">
              The studio has grown one discipline at a time. The people you meet in the first week are the people who hand you the keys.
            </p>
          </Reveal>
        </div>
        <ol className="border-t border-charcoal/15 lg:col-span-7">
          {milestones.map((m) => (
            <Reveal as="li" key={m.year} className="grid gap-x-8 gap-y-2 border-b border-charcoal/15 py-8 sm:grid-cols-[7rem_1fr]">
              <span className="display-md lining-nums text-bronze-deep">{m.year}</span>
              <div>
                <h3 className="display-md">{m.title}</h3>
                <p className="mt-2 max-w-[34rem] text-ash">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="on-dark grid bg-charcoal text-ivory lg:grid-cols-12">
        <div className="relative h-[90vw] lg:col-span-5 lg:h-auto">
          <Photo name="saltbox-bath" sizes="(min-width: 64rem) 60vw, 100vw" className="!absolute inset-0" />
        </div>
        <div className="px-[clamp(1.25rem,4.5vw,4.5rem)] py-20 md:py-32 lg:col-span-7 lg:pl-20">
          <Reveal>
            <h2 className="display-lg">What we believe</h2>
          </Reveal>
          <div className="mt-12 space-y-12">
            {principles.map((p) => (
              <Reveal key={p.title}>
                <h3 className="display-md text-gold">{p.title}</h3>
                <p className="mt-3 max-w-[38rem] text-lg text-ivory/75">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <Reveal>
          <h2 className="display-lg">The people you will work with</h2>
        </Reveal>
        <ul className="mt-12 grid gap-x-[clamp(1.25rem,2.5vw,2.5rem)] gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {team.map((person, i) => (
            <Reveal as="li" key={person.name} delay={i * 0.07} className={`group ${i % 2 ? 'lg:mt-16' : ''}`}>
              <Photo
                name={person.image}
                sizes="(min-width: 64rem) 23vw, (min-width: 40rem) 46vw, 100vw"
                className="aspect-[4/5] rounded-lg grayscale-[0.85] sepia-[0.18] transition-[filter] duration-700 group-hover:grayscale-0 group-hover:sepia-0"
                imgClassName="object-top"
              />
              <h3 className="display-md mt-5">{person.name}</h3>
              <p className="text-[0.9375rem] text-bronze-deep">{person.role}</p>
              <p className="mt-3 max-w-[26rem] text-[0.9375rem] text-ash">{person.bio}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-label="Studio experience" className="bg-sand py-20 md:py-28">
        <dl className="shell grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {experience.map((e, i) => (
            <Reveal key={e.label} delay={i * 0.07} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-ash">{e.label}</dt>
              <dd className="font-serif text-[clamp(2.75rem,6.5vw,6.5rem)] leading-none lining-nums">{e.value}</dd>
            </Reveal>
          ))}
        </dl>
        <div className="shell mt-14">
          <div className="border-t border-charcoal/15 pt-12">
            <h2 className="sr-only">What we are proud of</h2>
            <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
              {achievements.map((a) => <li key={a.title}><h3 className="display-sm">{a.title}</h3><p className="mt-2 text-ash">{a.text}</p></li>)}
            </ul>
            <SampleNote className="mt-10 text-ash">Figures on this page are samples for demonstration.</SampleNote>
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <div className="mb-12 grid gap-x-16 gap-y-5 md:mb-16 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="display-lg">How a project moves through the studio</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-[34rem] text-lg text-ash">
              A typical home takes about a year. You always know which phase you are in, what it costs and what we need from you.
            </p>
          </Reveal>
        </div>
        <ProcessTimeline />
      </section>

      <CTASection
        title="Come and sit at the table"
        text="Visit the studio, handle the samples and talk through your project over coffee. We can also meet by video."
        image="kontor-board"
      />
    </>
  )
}
