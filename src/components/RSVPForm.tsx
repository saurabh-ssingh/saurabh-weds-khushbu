import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Heart } from 'lucide-react'
import { wedding } from '../data/weddingConfig'
import { submitRsvp, type RsvpResponse } from '../services/rsvp'
import { SectionTitle } from './Editorial'

type AttendanceChoice = (typeof wedding.rsvp.options)[number]['value']

export default function RSVPForm() {
  const reduce = useReducedMotion()
  const [choice, setChoice] = useState<AttendanceChoice | ''>('')
  const [reply, setReply] = useState<RsvpResponse | null>(null)
  const [draft, setDraft] = useState<RsvpResponse | null>(null)
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!choice) return
    const data = new FormData(event.currentTarget)
    try {
      const response = submitRsvp({ name: String(data.get('name') ?? ''), attendance: 'yes', message: String(data.get('message') ?? '') })
      setReply(response)
      setDraft(response)
      setError('')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Please check your response.')
    }
  }

  return <section id="rsvp" className="section rsvp">
    <div className="rsvp-paper">
      <SectionTitle label="Kindly reply">{wedding.rsvp.title}</SectionTitle>
      <p className="lede">{wedding.rsvp.intro}</p>
      {reply ? <motion.div className="rsvp-confirmation" role="status"
        initial={reduce ? false : { opacity: 0.65, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.38, ease: 'easeOut' }}>
        <Heart size={26} /><h3>Thank you, {reply.name}.</h3>
        <p>Your response was previewed on this page. It has not been sent or saved.</p>
        <button className="text-link" type="button" onClick={() => setReply(null)}>Edit response <ArrowRight size={16} /></button>
      </motion.div> : <form onSubmit={handleSubmit}>
        <label>Guest name<input required name="name" autoComplete="name" defaultValue={draft?.name ?? ''} maxLength={100} placeholder="Your full name" /></label>
        <fieldset className="attendance">
          <legend>Will you attend?</legend>
          <div className="attendance-options">
            {wedding.rsvp.options.map(option => <label key={option.value}>
              <input type="radio" name="attendance" value={option.value} checked={choice === option.value}
                onChange={() => setChoice(option.value)} required aria-label={option.label}
                aria-describedby={'attendance-' + option.value} />
              <span className="attendance-copy">
                <strong>{option.label}</strong>
                <span id={'attendance-' + option.value}>{option.detail}</span>
              </span>
            </label>)}
          </div>
        </fieldset>
        <label><span className="field-label">A message for the couple <small>(optional)</small></span><textarea name="message" rows={3} defaultValue={draft?.message ?? ''} maxLength={500} placeholder="Leave your wishes…" /></label>
        {error && <p role="alert">{error}</p>}
        <button type="submit" className="button button-dark">Submit RSVP <ArrowRight size={16} /></button>
        <p className="form-note">Preview only. Responses stay on this page.</p>
      </form>}
    </div>
  </section>
}
