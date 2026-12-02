import { motion, useIsPresent, useReducedMotion } from 'framer-motion'
import { ChevronDown, Flower2 } from 'lucide-react'
import { fullDate, wedding } from '../data/weddingConfig'
import { Ornament } from './Editorial'

const openingEase = [0.22, 1, 0.36, 1] as const
const nameReveal = {
  resting: { opacity: 0.55, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.58, ease: openingEase } },
}

export default function InvitationCover({ onOpen }: { onOpen: () => void }) {
  const reduce = useReducedMotion()
  const isPresent = useIsPresent()

  return (
    <motion.main
      className="cover"
      style={{ '--floral-image': 'url(' + wedding.cover.image + ')' } as React.CSSProperties}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.42, delay: reduce ? 0 : 0.28 }}
      inert={!isPresent}
      aria-labelledby="cover-title"
    >
      <img className="cover-backdrop" src={wedding.cover.backdrop} alt="" fetchPriority="high" />
      <div className="cover-frame" aria-hidden="true" />
      <div className="cover-stationery">
        <motion.div
          className="cover-envelope"
          aria-hidden="true"
          exit={reduce ? {} : { y: 52, opacity: 0 }}
          transition={{ duration: 0.65, ease: openingEase }}
        />
        <motion.div
          className="cover-paper"
          initial={reduce ? false : { y: 10 }}
          animate={{ y: 0 }}
          exit={reduce ? {} : { y: -48, opacity: 0, scale: 1.02 }}
          transition={{ duration: reduce ? 0 : 0.67, ease: openingEase }}
        >
          <Flower2 className="cover-emblem" size={30} strokeWidth={1.05} aria-hidden="true" />
          <p className="eyebrow cover-intro">{wedding.cover.intro}</p>
          <motion.h1 className="cover-names" id="cover-title" initial={reduce ? false : 'resting'}
            animate="visible" transition={{ staggerChildren: 0.085, delayChildren: 0.08 }}>
            <motion.span variants={nameReveal}>{wedding.couple.first}</motion.span>
            <motion.em variants={nameReveal}>&amp;</motion.em>
            <motion.span variants={nameReveal}>{wedding.couple.second}</motion.span>
          </motion.h1>
          <Ornament />
          <p className="eyebrow cover-request">{wedding.cover.invitation}</p>
          <time className="cover-date" dateTime={wedding.date}>{fullDate}</time>
          {wedding.venue.location && <p className="eyebrow cover-location">{wedding.venue.location}</p>}
        </motion.div>
        <motion.button
          type="button"
          className="cover-open"
          onClick={onOpen}
          exit={reduce ? {} : { y: 25, opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.42, ease: openingEase }}
        >
          <span className="wax-seal" aria-hidden="true"><span>{wedding.couple.initials}</span></span>
          <span className="eyebrow">Open Invitation</span>
          <ChevronDown size={16} strokeWidth={1.25} aria-hidden="true" />
        </motion.button>
      </div>
    </motion.main>
  )
}
