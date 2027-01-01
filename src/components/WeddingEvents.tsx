import { motion } from 'framer-motion'
import { ArrowUpRight, Flame, Flower2, Music2, Sparkles, Sun } from 'lucide-react'
import { formatEventTime, formatWeddingDate, type getInvitationDetails } from '../data/weddingConfig'
import { SectionTitle, useScrollReveal } from './Editorial'

const icons = { sun: Sun, flower: Flower2, music: Music2, flame: Flame, sparkles: Sparkles }

export default function WeddingEvents({ events }: Pick<ReturnType<typeof getInvitationDetails>, 'events'>) {
  const reveal = useScrollReveal()
  return <section id="events" className="section events">
    <div className="shell">
      <SectionTitle label="Join us">Wedding Celebrations</SectionTitle>
      <div className="event-list">{events.map(event => {
        const Icon = icons[event.icon]
        return <motion.article key={event.name} className="event-row" {...reveal()}>
          <div className="event-icon"><Icon size={24} strokeWidth={1.3} /></div>
          <div><h3>{event.name}</h3><p>{event.description}</p>{event.dress && <p className="event-dress">Dress code · {event.dress}</p>}</div>
          <div className="event-details">
            {event.date ? <time dateTime={event.date}>
              {formatWeddingDate(event.date, { weekday: 'short', day: 'numeric', month: 'short' })}
              {event.time && ' · ' + formatEventTime(event.date, event.time)}
            </time> : <p>Date to be confirmed</p>}
            {event.venue?.name && <p>{event.venue.name}</p>}
            {event.venue?.directions && <a className="text-link" href={event.venue.directions} target="_blank" rel="noreferrer" aria-label={'Directions to ' + event.name}>Directions <ArrowUpRight size={15} /></a>}
          </div>
        </motion.article>
      })}</div>
    </div>
  </section>
}
