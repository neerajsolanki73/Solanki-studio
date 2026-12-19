import { Check, Minus } from 'lucide-react'
import Button from '@/components/common/Button'
import CTASection from '@/components/common/CTASection'
import PageHeader from '@/components/common/PageHeader'
import { Reveal } from '@/components/common/Reveal'
import { comparison, packages } from '@/data/pricing'
import { useSeo } from '@/hooks/useSeo'

function Cell({ value }) {
  if (typeof value === 'string') return value
  return value ? (
    <><Check className="mx-auto size-5 text-bronze-deep" strokeWidth={1.9} aria-hidden="true" /><span className="sr-only">Included</span></>
  ) : (
    <><Minus className="mx-auto size-4 text-ash" strokeWidth={1.5} aria-hidden="true" /><span className="sr-only">Not included</span></>
  )
}

export default function Pricing() {
  useSeo({ title: 'Pricing', description: 'Three interior design packages: Essential, Premium and Signature. Compare what each one includes.', image: 'ivoire-hearth' })
  return (
    <>
      <PageHeader title="Three Packages," accent="Clear Scope" image="gallery-wall">
        <p>Start with a plan, commission a complete design or hand over the whole project. Prices are starting points. Your quotation follows the first consultation.</p>
      </PageHeader>

      <section className="shell py-16 md:py-24" aria-label="Packages">
        <ul className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {packages.map((p, i) => {
            const muted = p.highlighted ? 'text-ivory/80' : 'text-ash'
            return (
              <Reveal as="li" key={p.id} delay={i * 0.08} className={p.highlighted ? 'on-dark' : ''}>
                <div className={`flex h-full flex-col rounded-lg p-7 sm:p-9 ${p.highlighted ? 'bg-charcoal text-ivory' : 'border border-charcoal/15 bg-surface'}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="display-md">{p.name}</h2>
                    {p.highlighted && <span className="rounded-full bg-gold px-3 py-1 text-sm text-ink">Full design service</span>}
                  </div>
                  <p className={`mt-3 ${muted}`}>{p.summary}</p>
                  <p className="mt-7"><span className={`font-serif lining-nums text-[2.5rem] leading-none ${p.highlighted ? 'text-gold' : ''}`}>{p.price}</span> <span className={muted}>{p.unit}</span></p>
                  <ul className={`mt-7 flex-1 space-y-3 border-t pt-7 ${p.highlighted ? 'border-ivory/20' : 'border-charcoal/15'}`}>
                    {p.features.map((f) => <li key={f} className="flex gap-3"><Check className={`mt-1 size-5 shrink-0 ${p.highlighted ? 'text-gold' : 'text-bronze-deep'}`} strokeWidth={1.8} aria-hidden="true" />{f}</li>)}
                  </ul>
                  <Button to={`/booking?package=${p.id}`} variant={p.highlighted ? 'gold' : 'outline'} arrow className="mt-9 w-full">Choose {p.name}</Button>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </section>

      <section className="bg-sand py-16 md:py-24">
        <div className="shell">
          <Reveal><h2 className="display-lg">Compare the packages</h2></Reveal>
          <div className="relative mt-8 overflow-x-auto md:mt-12" tabIndex={0} role="region" aria-label="Package comparison">
            <table className="w-full min-w-[38rem] text-center">
              <thead>
                <tr className="border-b border-charcoal/30">
                  <th scope="col" className="py-4 text-left"><span className="sr-only">Feature</span></th>
                  {packages.map((p) => <th key={p.id} scope="col" className="w-1/5 py-4 font-serif text-xl font-normal">{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {comparison.map(([feature, ...values]) => (
                  <tr key={feature} className="border-b border-charcoal/12">
                    <th scope="row" className="py-4 pr-4 text-left font-normal">{feature}</th>
                    {values.map((v, i) => <td key={packages[i].id} className="px-2 py-4 text-[0.9375rem]"><Cell value={v} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-[40rem] text-lg">Larger home, hotel or a scope that does not fit a package? Ask for a custom quotation.</p>
            <div className="flex flex-wrap gap-3">
              <Button to="/contact" variant="solid">Request a custom quotation</Button>
              <Button to="/calculator" variant="outline">Estimate my budget</Button>
            </div>
          </div>
        </div>
      </section>
      <CTASection title="Not sure which one fits?" text="Book a consultation. We will suggest the smallest package that does the job." image="ivoire-salon" />
    </>
  )
}
