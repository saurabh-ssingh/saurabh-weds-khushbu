type EventVenue = { name: string; directions?: string }
type WeddingVenue = EventVenue & { address: string; location?: string; embed?: string }

type WeddingEvent = {
  name: string
  icon: 'sun' | 'flower' | 'music' | 'flame' | 'sparkles'
  date?: string
  time?: string
  description: string
  venue?: EventVenue
  dress?: string
}

const date = '2027-02-15'
const offset = '+05:30'
const time: string | undefined = undefined
const venue: WeddingVenue = {
  name: 'Shree Nand Vatika',
  address: 'Nauli, Ghazipur',
  location: 'Nauli, Ghazipur',
  directions: 'https://share.google/veWkQHofrgbmTl50L',
}

const tilakVenue: EventVenue = {
  name: 'Shree Ram Vatika, Dharani, Ghazipur',
  directions: 'https://maps.app.goo.gl/z2b5FBSt4sj1RTJz6',
}

const dharaniVenue: EventVenue = {
  name: 'Dharani, Ghazipur',
  directions: 'https://maps.app.goo.gl/LoMCqhmouafNTZ6D7',
}

const events: WeddingEvent[] = [
  { name: 'Tilak', icon: 'sparkles', date: '2027-02-11', venue: tilakVenue, description: 'Our families come together to bless the groom and begin the wedding festivities.' },
  { name: 'Haldi', icon: 'sun', date: '2027-02-13', venue: dharaniVenue, description: 'A celebration of turmeric, marigolds, and laughter.' },
  { name: 'Mehendi & Sangeet', icon: 'flower', date: '2027-02-14', venue: dharaniVenue, description: 'Join us for henna, music, and dancing with families.' },
  { name: 'Wedding Ceremony', icon: 'flame', date, time, venue, description: 'Join us as we take our pheras.' },
]

export const wedding = {
  couple: { first: 'Saurabh', second: 'Khushbu', initials: 'S · K' },
  date,
  timezone: 'Asia/Kolkata',
  countdownStart: date + 'T' + (time ?? '00:00') + ':00' + offset,
  venue,
  events,
  cover: {
    image: '/media/florals.jpg',
    backdrop: '/media/invitation-florals.jpg',
    intro: 'Together with our families',
    invitation: 'Request the honour of your presence',
  },
  welcome: {
    tagline: 'Two hearts, one beautiful journey.',
    photo: '/media/portrait.jpg',
    alt: 'An Indian couple beneath a sandstone palace arch',
  },
  story: {
    title: 'Two Souls, One Journey',
    intro: 'Some stories begin with a grand gesture. Ours began with a conversation we never wanted to end.',
    photo: '/media/walk.jpg',
    alt: 'An Indian couple walking together through a sandstone colonnade',
    milestones: [
      { title: 'The first hello', text: 'A chance introduction became hours of conversation and the beginning of something wonderful.' },
      { title: 'The sweetest yes', text: 'Surrounded by the people we love, we said yes to a lifetime of small adventures together.' },
      { title: 'The next chapter', text: 'Now we get to celebrate that promise with all of you.' },
    ],
  },
  gallery: [
    { src: '/media/portrait.jpg', caption: 'Beneath the palace arch' },
    { src: '/media/hands.jpg', caption: 'The little details' },
    { src: '/media/walk.jpg', caption: 'Side by side' },
  ],
  sharing: { image: '/media/share.jpg' },
  music: '/media/mangal-rang.m4a',
  rsvp: {
    title: 'Will you join us?',
    intro: 'The dance floor is calling. Will you pick up?',
    options: [
      { value: 'count-me-in', label: 'Count me in!', detail: 'My wedding outfit is ready.' },
      { value: 'dance-floor', label: 'Yes, save me a dance!', detail: 'I’ve been practising my moves.' },
      { value: 'first-in-line', label: 'Yes, with bells on!', detail: 'I’ll be first in line for the mithai.' },
    ] as const,
  },
  farewell: { text: 'Your presence will make our celebration even more special.', signoff: 'With love and gratitude' },
}

export const coupleName = wedding.couple.first + ' & ' + wedding.couple.second

export function formatWeddingDate(value: string, options: Intl.DateTimeFormatOptions) {
  const instant = value.length === 10 ? new Date(value + 'T12:00:00Z') : new Date(value)
  const timeZone = value.length === 10 ? 'UTC' : wedding.timezone
  return new Intl.DateTimeFormat('en-IN', { ...options, timeZone }).format(instant)
}

export const fullDate = formatWeddingDate(wedding.date, { day: 'numeric', month: 'long', year: 'numeric' })

export const weddingMetadata = {
  title: coupleName + ' | Wedding Invitation',
  description: 'Join ' + wedding.couple.first + ' and ' + wedding.couple.second + ' as they begin their beautiful journey together.',
  image: wedding.sharing.image,
  imageAlt: coupleName + ' wedding invitation artwork',
}

export function formatEventTime(date: string, time: string) {
  return formatWeddingDate(date + 'T' + time + ':00' + offset, { hour: 'numeric', minute: '2-digit', hour12: true })
}
