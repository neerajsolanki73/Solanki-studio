import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/** Text and small blocks: rise gently into place once. */
export function Reveal({ children, delay = 0, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Tag>
  )
}

/**
 * Large photographs: uncovered from the bottom edge, like a blind being raised.
 * A 2% sliver stays unclipped (but transparent) while hidden. Browsers treat a fully
 * clipped image as off screen and would not lazy-load it until the reveal had begun.
 */
export function Unveil({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        className="size-full"
        variants={{
          hidden: { clipPath: 'inset(98% 0% 0% 0%)', opacity: 0 },
          shown: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 },
        }}
        transition={{ duration: 1.3, ease, delay, opacity: { duration: 0.05, delay } }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
