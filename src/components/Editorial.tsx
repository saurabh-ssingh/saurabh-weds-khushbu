import { motion, useReducedMotion, type MotionProps } from 'framer-motion'
import { Flower2 } from 'lucide-react'
import type { ReactNode } from 'react'

export function Ornament() {
  const reduce = useReducedMotion()
  const initial = reduce ? false : { scaleX: 0.35, opacity: 0.25 }
  const transition = { duration: reduce ? 0 : 0.66, ease: 'easeOut' } as const

  return <div className="ornament" aria-hidden="true">
    <motion.span style={{ transformOrigin: 'right' }} initial={initial} whileInView={{ scaleX: 1, opacity: 0.5 }} viewport={{ once: true }} transition={transition} />
    <Flower2 size={17} strokeWidth={1.2} />
    <motion.span style={{ transformOrigin: 'left' }} initial={initial} whileInView={{ scaleX: 1, opacity: 0.5 }} viewport={{ once: true }} transition={transition} />
  </div>
}

export function useScrollReveal() {
  const reduce = useReducedMotion()

  return (delay = 0): MotionProps => ({
    initial: reduce ? false : { opacity: 0.75, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduce ? 0 : 0.55, delay: reduce ? 0 : delay, ease: 'easeOut' },
  })
}

export function SectionTitle({ label, children }: { label: string; children: ReactNode }) {
  const reveal = useScrollReveal()
  return <div className="section-title">
    <motion.p className="eyebrow" {...reveal()}>{label}</motion.p>
    <motion.h2 {...reveal(0.08)}>{children}</motion.h2>
    <Ornament />
  </div>
}
