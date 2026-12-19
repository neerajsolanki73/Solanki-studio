import { ChevronDown } from 'lucide-react'
import Button from '@/components/common/Button'
import PageHeader from '@/components/common/PageHeader'
import { faqs } from '@/data/studio'
import { useSeo } from '@/hooks/useSeo'

export default function Faq() {
  useSeo({ title: 'FAQs', description: 'Answers about consultations, budgets, timelines and the client portal at SOLANKI Studio.' })
  return (
    <>
      <PageHeader compact title="Questions," accent="Answered" image="oak-corridor" />
      <section className="shell grid gap-x-16 gap-y-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="border-t border-charcoal/15 lg:col-span-8">
          {faqs.map(([question, answer], i) => (
            <details key={question} open={i === 0} className="group border-b border-charcoal/15">
              <summary className="display-sm flex list-none items-center justify-between gap-6 py-6 transition-colors hover:text-bronze-deep [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180" strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <p className="max-w-[44rem] pb-7 text-ash">{answer}</p>
            </details>
          ))}
        </div>
        <aside className="self-start rounded-lg bg-sand p-7 lg:col-span-4">
          <h2 className="display-md">Something else?</h2>
          <p className="mt-3 text-ash">Write to us and a designer will answer.</p>
          <Button to="/contact" arrow className="mt-6">Contact the studio</Button>
        </aside>
      </section>
    </>
  )
}
