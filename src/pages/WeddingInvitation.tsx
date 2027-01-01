import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import InvitationCover from '../components/InvitationCover'
import HeroSection from '../components/HeroSection'
import OurStory from '../components/OurStory'
import WeddingEvents from '../components/WeddingEvents'
import { SectionTitle } from '../components/Editorial'
import Countdown from '../components/Countdown'
import PhotoGallery from '../components/PhotoGallery'
import VenueSection from '../components/VenueSection'
import WeddingContacts from '../components/WeddingContacts'
import Footer from '../components/Footer'
import MusicPlayer, { type MusicPlayerHandle } from '../components/MusicPlayer'

import { getInvitationDetails } from '../data/weddingConfig'

function InvitationContent() {
  const { events, contacts } = getInvitationDetails(window.location.search)
  useEffect(() => {
    document.getElementById('invitation-title')?.focus({ preventScroll: true })
  }, [])

  return <main className="invitation-content">
    <HeroSection />
    <OurStory />
    <WeddingEvents events={events} />
    <section className="section countdown-section"><SectionTitle label="Counting down">Until We Say I Do</SectionTitle><Countdown /></section>
    <PhotoGallery />
    <VenueSection />
    <WeddingContacts contacts={contacts} />
    <Footer />
  </main>
}

export default function WeddingInvitation() {
  const [open, setOpen] = useState(false)
  const music = useRef<MusicPlayerHandle>(null)

  function openInvitation() {
    // Start audio within the click or key activation, before the cover animates out.
    void music.current?.play()
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' })
    setOpen(true)
  }

  return <>
    <div className="invitation-stage">
      <AnimatePresence>
        {!open && <InvitationCover key="cover" onOpen={openInvitation} />}
      </AnimatePresence>
      {open && <InvitationContent />}
    </div>
    <MusicPlayer ref={music} visible={open} />
  </>
}
