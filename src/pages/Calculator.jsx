import CTASection from '@/components/common/CTASection'
import EstimateForm from '@/components/calculator/EstimateForm'
import PageHeader from '@/components/common/PageHeader'
import { useSeo } from '@/hooks/useSeo'

export default function Calculator() {
  useSeo({ title: 'Budget Calculator', description: 'Get an approximate cost range for your interior by room, style, area and finish level, with a full breakdown.', image: 'ivoire-family' })
  return (
    <>
      <PageHeader title="What will it" accent="cost?" image="ivoire-family">
        <p>Choose your room, style and finish level. The range updates as you go and shows where the money would be spent.</p>
      </PageHeader>
      <EstimateForm />
      <CTASection title="A range is a start. A visit gives you a price." text="Book a consultation and we will look at the space, the structure and your priorities before we write a quotation." image="loft-window" />
    </>
  )
}
