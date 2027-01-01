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

const uttampurVenue: EventVenue = {
  name: 'Uttampur, Bihar',
  directions: 'https://www.google.com/maps/search/?api=1&query=25.4154656%2C83.9082483',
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
    photo: '/media/couple-floral-portrait.jpg',
    alt: 'Saurabh and Khushbu together in front of a wall of flowers',
  },
  story: {
    title: 'Two Souls, One Journey',
    intro: 'Some stories begin with a grand gesture. Ours began with a conversation we never wanted to end.',
    photo: '/media/couple-garden-dance.jpg',
    alt: 'Saurabh and Khushbu dancing together in the garden',
    milestones: [
      { title: 'The first hello', text: 'A chance introduction became hours of conversation and the beginning of something wonderful.' },
      { title: 'The sweetest yes', text: 'Surrounded by the people we love, we said yes to a lifetime of small adventures together.' },
      { title: 'The next chapter', text: 'Now we get to celebrate that promise with all of you.' },
    ],
  },
  gallery: [
    { src: '/media/couple-floral-portrait.jpg', caption: 'Among the flowers' },
    { src: '/media/couple-garden-dance.jpg', caption: 'A dance in the garden' },
    { src: '/media/couple-garden-twirl.jpg', caption: 'One more twirl' },
  ],
  music: '/media/mangal-rang.m4a',
  contacts: [
    { number: '+919792733298', display: '+91 97927 33298' },
    { number: '+917408440104', display: '+91 74084 40104' },
  ],
  farewell: { text: 'Your presence will make our celebration even more special.', family: '& family', signoff: 'With love and gratitude' },
}

export const coupleName = wedding.couple.first + ' & ' + wedding.couple.second

export function getInvitationDetails(search: string) {
  if (new URLSearchParams(search).get('side') !== 'bride') {
    return { events: wedding.events, contacts: wedding.contacts }
  }

  return {
    events: wedding.events.map(event => event.venue === dharaniVenue ? { ...event, venue: uttampurVenue } : event),
    contacts: [
      { number: '+919891215507', display: '+91 98912 15507' },
      { number: '+918588954111', display: '+91 85889 54111' },
    ],
  }
}

export function formatWeddingDate(value: string, options: Intl.DateTimeFormatOptions) {
  const instant = value.length === 10 ? new Date(value + 'T12:00:00Z') : new Date(value)
  const timeZone = value.length === 10 ? 'UTC' : wedding.timezone
  return new Intl.DateTimeFormat('en-IN', { ...options, timeZone }).format(instant)
}

export const fullDate = formatWeddingDate(wedding.date, { day: 'numeric', month: 'long', year: 'numeric' })

export function formatEventTime(date: string, time: string) {
  return formatWeddingDate(date + 'T' + time + ':00' + offset, { hour: 'numeric', minute: '2-digit', hour12: true })
}
