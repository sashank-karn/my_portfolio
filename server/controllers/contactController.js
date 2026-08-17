import ContactMessage from '../models/ContactMessage.js'
import validateContactMessage from '../utils/validateContactMessage.js'

const createMessage = async (req, res) => {
  const validation = validateContactMessage(req.body)

  if (!validation.isValid) {
    res.status(400)
    throw new Error(validation.message)
  }

  if (validation.isSpam) {
    res.status(201).json({
      success: true,
      message: 'Thanks for your message. I will get back to you soon.'
    })
    return
  }

  await ContactMessage.create(validation.data)
  res.status(201).json({
    success: true,
    message: 'Thanks for your message. I will get back to you soon.'
  })
}

export { createMessage }
