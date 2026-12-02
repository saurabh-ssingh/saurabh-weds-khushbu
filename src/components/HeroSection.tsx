import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { fullDate, wedding } from '../data/weddingConfig'
import Countdown from './Countdown'
import { Ornament } from './Editorial'

export default function HeroSection() {
  const reduce = useReducedMotion()

  return <header className="hero">
    <div className="hero-inner">
      <motion.div className="hero-copy"
        initial={reduce ? false : { opacity: 0.85, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.7, ease: 'easeOut' }}>
        <Ornament />
        <p className="eyebrow hero-kicker">The wedding of</p>
        <h1 tabIndex={-1} id="invitation-title">
          <span>{wedding.couple.first}</span> <em>&amp;</em> <span>{wedding.couple.second}</span>
        </h1>
        <p className="hero-tagline">{wedding.welcome.tagline}</p>
        <p className="wedding-date"><time dateTime={wedding.date}>{fullDate}</time>{wedding.venue.location && <><span aria-hidden="true">·</span>{wedding.venue.location}</>}</p>
        <Countdown />
        <a className="text-link scroll-link" href="#story">Discover our story <ArrowDown size={16} /></a>
      </motion.div>
      <motion.div className="hero-portrait"
        initial={reduce ? false : { opacity: 0.78, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.85, delay: reduce ? 0 : 0.08, ease: 'easeOut' }}>
        <div className="hero-image">
          <motion.img src={wedding.welcome.photo} alt={wedding.welcome.alt} fetchPriority="high"
            initial={reduce ? false : { scale: 1.085 }} animate={{ scale: 1 }}
            transition={{ duration: reduce ? 0 : 1.15, delay: reduce ? 0 : 0.28, ease: 'easeOut' }} />
        </div>
      </motion.div>
    </div>
  </header>
}
