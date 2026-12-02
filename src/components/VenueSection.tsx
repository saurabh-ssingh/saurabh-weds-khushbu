import { ArrowUpRight, MapPin } from 'lucide-react'
import { wedding } from '../data/weddingConfig'
import { SectionTitle } from './Editorial'

export default function VenueSection() {
  const { venue } = wedding
  return <section id="venue" className="section venue">
    <div className={venue.embed ? 'shell venue-layout' : 'shell'}>
      <div>
        <MapPin className="venue-pin" size={27} strokeWidth={1.3} />
        <SectionTitle label="The venue">{venue.name || 'Venue to be announced'}</SectionTitle>
        {venue.address && <p className="lede">{venue.address}</p>}
        {venue.directions && <a className="button button-dark" href={venue.directions} target="_blank" rel="noreferrer">Get Directions <ArrowUpRight size={16} /></a>}
      </div>
      {venue.embed && <iframe src={venue.embed} loading="lazy" title={'Google Maps location for ' + venue.name} referrerPolicy="strict-origin-when-cross-origin" />}
    </div>
  </section>
}
