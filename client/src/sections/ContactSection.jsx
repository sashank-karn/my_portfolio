import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { portfolioConfig } from '../data/portfolioConfig'
import { sendContactMessage } from '../services/portfolioApi'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
}

function ContactSection() {
  const [formData, setFormData] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setStatus({ type: '', message: '' })
    setIsSubmitting(true)

    try {
      await sendContactMessage(formData)
      setStatus({ type: 'success', message: 'Message sent. Thank you for reaching out.' })
      setFormData(initialForm)
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Unable to send message right now.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container contact-layout">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let us Build Something Practical"
            description="For collaboration, internships, projects, or technical discussions."
          />
          <div className="contact-links">
            <a href={`mailto:${portfolioConfig.social.email}`}>{portfolioConfig.social.email}</a>
            <a href={portfolioConfig.social.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={portfolioConfig.social.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="contact-form" noValidate>
          <label>
            Name
            <input name="name" value={formData.name} onChange={onChange} required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={formData.email} onChange={onChange} required />
          </label>
          <label>
            Subject
            <input name="subject" value={formData.subject} onChange={onChange} required />
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={formData.message}
              onChange={onChange}
              rows="5"
              required
            />
          </label>
          <button type="submit" className="button button-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
          {status.message ? <p className={`form-status ${status.type}`}>{status.message}</p> : null}
        </form>
      </div>
    </section>
  )
}

export default ContactSection
