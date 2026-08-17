const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ALLOWED_FIELDS = new Set(['name', 'email', 'message', 'website'])

function validateContactMessage(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { isValid: false, message: 'Please provide a valid message.' }
  }

  const hasUnexpectedField = Object.keys(payload).some((field) => !ALLOWED_FIELDS.has(field))
  if (hasUnexpectedField) {
    return { isValid: false, message: 'Please provide only the requested contact details.' }
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  const website = typeof payload.website === 'string' ? payload.website.trim() : ''

  if (!name || name.length > 80) {
    return { isValid: false, message: 'Please enter your name (up to 80 characters).' }
  }

  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { isValid: false, message: 'Please enter a valid email address.' }
  }

  if (!message || message.length > 2000) {
    return { isValid: false, message: 'Please enter a message of up to 2,000 characters.' }
  }

  return {
    isValid: true,
    isSpam: Boolean(website),
    data: { name, email, message }
  }
}

export default validateContactMessage
