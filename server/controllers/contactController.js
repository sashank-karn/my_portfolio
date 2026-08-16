import ContactMessage from '../models/ContactMessage.js'

const getMessages = async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 })
  res.status(200).json({ success: true, data: messages })
}

const createMessage = async (req, res) => {
  const { name, email, subject, message } = req.body

  if (!name || !email || !subject || !message) {
    res.status(400)
    throw new Error('Name, email, subject and message are required')
  }

  const createdMessage = await ContactMessage.create({ name, email, subject, message })
  res.status(201).json({
    success: true,
    data: createdMessage,
    message: 'Message sent successfully'
  })
}

const updateMessageStatus = async (req, res) => {
  const { status } = req.body
  const message = await ContactMessage.findById(req.params.id)

  if (!message) {
    res.status(404)
    throw new Error('Message not found')
  }

  message.status = status || message.status
  const updated = await message.save()

  res.status(200).json({ success: true, data: updated })
}

export { getMessages, createMessage, updateMessageStatus }
