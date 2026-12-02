import { motion } from 'framer-motion'
import { wedding } from '../data/weddingConfig'
import { SectionTitle, useScrollReveal } from './Editorial'

export default function OurStory() {
  const reveal = useScrollReveal()
  return <section id="story" className="section story">
    <div className="shell story-layout">
      <div className="story-intro">
        <SectionTitle label="Our story">{wedding.story.title}</SectionTitle>
        <p className="lede">{wedding.story.intro}</p>
      </div>
      <motion.div className="story-image" {...reveal()}><img src={wedding.story.photo} alt={wedding.story.alt} loading="lazy" /></motion.div>
      <ol className="timeline">{wedding.story.milestones.map((item, index) => <motion.li key={item.title} {...reveal(index * 0.065)}><h3>{item.title}</h3><p>{item.text}</p></motion.li>)}</ol>
    </div>
  </section>
}
