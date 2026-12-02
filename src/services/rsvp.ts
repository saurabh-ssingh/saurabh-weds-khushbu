export interface RsvpResponse {
  name: string
  attendance: 'yes'
  message: string
}

export function submitRsvp(response: RsvpResponse) {
  const name = response.name.trim()
  if (!name) throw new Error('Please enter your name.')
  return { ...response, name, message: response.message.trim() }
}
