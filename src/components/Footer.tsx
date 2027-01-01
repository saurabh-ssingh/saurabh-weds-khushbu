import { motion } from 'framer-motion'
import { coupleName, wedding } from '../data/weddingConfig'
import { Ornament, useScrollReveal } from './Editorial'

export default function Footer() {
  const reveal = useScrollReveal()
  return <footer className="footer" style={{ '--floral-image': 'url(' + wedding.cover.image + ')' } as React.CSSProperties}>
    <div>
      <Ornament />
      <motion.p {...reveal()}>{wedding.farewell.text}</motion.p>
      <motion.h2 {...reveal(0.09)}>{coupleName}<span className="footer-family">{wedding.farewell.family}</span></motion.h2>
      <motion.p className="eyebrow" {...reveal(0.16)}>{wedding.farewell.signoff}</motion.p>
    </div>
  </footer>
}
