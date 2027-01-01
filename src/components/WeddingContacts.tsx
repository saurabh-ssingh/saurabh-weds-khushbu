import { MessageCircle, Phone } from 'lucide-react'
import type { getInvitationDetails } from '../data/weddingConfig'
import { SectionTitle } from './Editorial'

export default function WeddingContacts({ contacts }: Pick<ReturnType<typeof getInvitationDetails>, 'contacts'>) {
  return <section id="contact" className="section wedding-contacts">
    <div className="contact-card">
      <SectionTitle label="Get in touch">For wedding enquiries</SectionTitle>
      <p className="lede">Need directions or help with the celebrations? Call or message us.</p>
      <div className="contact-links">
        {contacts.map(({ number, display }) => (
          <div className="contact-actions" key={number}>
            <a className="button button-dark" href={'tel:' + number} aria-label={'Call ' + display}>
              <Phone size={16} aria-hidden="true" />
              {display}
            </a>
            <a className="button button-whatsapp" href={'https://wa.me/' + number.replace(/\D/g, '')}
              target="_blank" rel="noopener noreferrer" aria-label={'Message ' + display + ' on WhatsApp'}>
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
}
