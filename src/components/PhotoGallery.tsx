import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { wedding } from '../data/weddingConfig'
import { SectionTitle, useScrollReveal } from './Editorial'

export default function PhotoGallery() {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const reduce = useReducedMotion()
  const reveal = useScrollReveal()
  const { gallery } = wedding
  const photo = gallery[index]

  function move(step: number) {
    setIndex(current => (current + step + gallery.length) % gallery.length)
  }

  function navigate(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  return <section id="gallery" className="section gallery">
    <div className="shell">
      <SectionTitle label="The two of us">Moments to Keep</SectionTitle>
      <div className="gallery-grid">
        {gallery.map((item, i) => <motion.button type="button" key={item.src} aria-label={'Enlarge photo: ' + item.caption} {...reveal(i * 0.06)}
          onClick={() => { setIndex(i); dialog.current?.showModal() }}>
          <img src={item.src} alt={item.caption} loading="lazy" /><span className="gallery-expand"><Maximize2 size={17} /></span>
        </motion.button>)}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Wedding photo gallery" onKeyDown={navigate}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <button type="button" className="icon-button lightbox-close" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X /></button>
        <div className="lightbox-content">
          <div className="lightbox-stage">
            <AnimatePresence initial={false}>
              <motion.img key={photo.src} src={photo.src} alt={photo.caption} initial={reduce ? false : { opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.28, ease: 'easeOut' }} />
            </AnimatePresence>
          </div>
          <div className="lightbox-bar">
            <button type="button" className="icon-button" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></button>
            <p aria-live="polite">{photo.caption} · {index + 1} / {gallery.length}</p>
            <button type="button" className="icon-button" aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></button>
          </div>
        </div>
      </dialog>
    </div>
  </section>
}
