import { BeforeAfter } from '@/components/common/CompareSlider'
import QuickEstimate from '@/components/calculator/QuickEstimate'
import RoomPreview from '@/components/services/RoomPreview'
import { Reveal } from '@/components/common/Reveal'

export const panelTitle = '!font-sans text-[1.35rem] max-[23rem]:text-[1.1rem] !font-medium tracking-[-0.01em]'

/** Before and after, 3D room and budget calculator, side by side. */
export default function ExperienceRow() {
  return (
    <section className="bg-ivory" aria-label="Try it yourself">
      <div className="mx-auto grid max-w-[112rem] gap-x-8 gap-y-14 px-[clamp(1.25rem,2.2vw,2.5rem)] py-14 lg:grid-cols-2 xl:grid-cols-[1fr_0.95fr_1.25fr] xl:gap-x-6 xl:py-8">
        <Reveal>
          <BeforeAfter
            before="london-before"
            after="london-after"
            sizes="(min-width: 80rem) 40vw, (min-width: 64rem) 60vw, 130vw"
            className="h-[22rem] rounded-lg sm:h-[26rem] xl:h-full xl:min-h-[23rem]"
            overlay={
              <div className="absolute inset-x-0 top-0 bg-linear-to-b from-[#f7f3ed] via-[#f7f3ed]/80 to-transparent p-4 pb-14 sm:p-5 sm:pb-14 text-[#28231d]">
                <h2 className={`${panelTitle} whitespace-nowrap`}>Before & After</h2>
                <p className="mt-1 w-[min(10rem,36vw)] text-[0.9375rem] leading-snug">See the transformation with our designs</p>
              </div>
            }
          />
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col border-charcoal/20 xl:border-x xl:px-6">
          <h2 className={panelTitle}>3D Interior Preview</h2>
          <p className="mt-1 text-[0.9375rem] text-ash">Explore your space in 3D</p>
          <RoomPreview className="mt-3 h-[20rem] sm:h-[24rem] xl:h-auto xl:min-h-[17rem] xl:flex-1" />
        </Reveal>
        <Reveal delay={0.16} className="lg:col-span-2 xl:col-span-1"><QuickEstimate /></Reveal>
      </div>
    </section>
  )
}
