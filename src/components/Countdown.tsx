import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { wedding } from '../data/weddingConfig'

const deadline = new Date(wedding.countdownStart).getTime()
const secondsRemaining = () => Math.max(0, Math.ceil((deadline - Date.now()) / 1000))

export default function Countdown() {
  const [seconds, setSeconds] = useState(secondsRemaining)
  const reduce = useReducedMotion()
  const finished = seconds === 0
  useEffect(() => {
    if (finished) return
    const timer = window.setInterval(() => setSeconds(secondsRemaining()), 1000)
    return () => window.clearInterval(timer)
  }, [finished])

  if (finished) return <p className="celebration">The celebration has begun!</p>

  const units = [
    ['Days', Math.floor(seconds / 86400)],
    ['Hours', Math.floor(seconds / 3600) % 24],
    ['Minutes', Math.floor(seconds / 60) % 60],
    ['Seconds', seconds % 60],
  ] as const

  return <div className="countdown" role="timer" aria-label="Time until the wedding">
    {units.map(([label, value]) => <div key={label}>
      <div className="count-digit">
        <span className="sr-only">{value}</span>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span aria-hidden="true" key={value} initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.15 }}>
            {String(value).padStart(2, '0')}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="eyebrow">{label}</span>
    </div>)}
  </div>
}
