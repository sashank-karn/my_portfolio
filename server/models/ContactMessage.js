import mongoose from 'mongoose'

const contactMessageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'archived'],
      default: 'new'
    }
  },
  {
    timestamps: true
  }
)

const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema)

export default ContactMessage
