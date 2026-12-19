import { motion } from 'framer-motion'
import Photo, { COVER_SIZES } from '@/components/common/Photo'

const enter = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay },
})

/** Dark opening of every inner page. `accent` is the part of the title set in gold. */
export default function PageHeader({ title, accent, image, children, compact = false }) {
  return (
    <header className="on-dark relative flex overflow-hidden bg-charcoal text-ivory">
      {image && (
        <>
          <Photo dark name={image} priority alt="" sizes={COVER_SIZES} className="!absolute inset-0" />
          <div aria-hidden="true" className="absolute inset-0 bg-charcoal/65 md:bg-transparent md:bg-linear-to-r md:from-charcoal md:from-15% md:via-charcoal/75 md:via-55% md:to-charcoal/20" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-charcoal/80 to-transparent" />
        </>
      )}
      <div className={`shell relative ${compact ? 'pt-32 pb-12 md:pt-36 md:pb-14' : 'pt-36 pb-16 md:pt-44 md:pb-24'}`}>
        <motion.h1 {...enter(0.05)} className={`${compact ? 'display-lg' : 'display-xl !text-[clamp(2.5rem,5.2vw,5.25rem)]'} max-w-[17ch]`}>
          {title}{accent && <> <span className="text-gold">{accent}</span></>}
        </motion.h1>
        {children && <motion.div {...enter(0.18)} className="mt-6 max-w-[36rem] text-lg text-ivory/85">{children}</motion.div>}
      </div>
    </header>
  )
}
