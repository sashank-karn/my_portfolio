import { useState } from 'react'
import { portfolioConfig } from '../data/portfolioConfig'
import { submitContactMessage } from '../lib/api'

const initialForm = { name: '', email: '', subject: '', message: '', website: '' }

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
    if (isSubmitting) return

    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await submitContactMessage(formData)
      setStatus({ type: 'success', message: response.message || 'Message sent successfully!' })
      setFormData(initialForm)
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to send your message. Please try again later.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="contact-section section">
      <div className="container contact-container">
        {/* === LEFT COLUMN: INFO & DIRECT LINKS === */}
        <div className="contact-info-col">
          <span className="contact-kicker">CONTACT</span>
          <h2 className="contact-title">Let’s connect</h2>
          <p className="contact-subtitle">
            Send a message or find me on LinkedIn and GitHub.
          </p>

          {/* Contact Details List */}
          <div className="contact-details-list">
            {/* Email Row */}
            <div className="contact-detail-row">
              <div className="contact-icon-circle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div className="contact-detail-text">
                <span className="detail-label">Email</span>
                <a href={`mailto:${portfolioConfig.social.email}`} className="detail-value">
                  {portfolioConfig.social.email}
                </a>
              </div>
            </div>

            {/* LinkedIn Row */}
            <div className="contact-detail-row">
              <div className="contact-icon-circle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <div className="contact-detail-text">
                <span className="detail-label">LinkedIn</span>
                <a
                  href={portfolioConfig.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="detail-value"
                >
                  linkedin.com/in/sashank071
                </a>
              </div>
            </div>

            {/* GitHub Row */}
            <div className="contact-detail-row">
              <div className="contact-icon-circle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </div>
              <div className="contact-detail-text">
                <span className="detail-label">GitHub</span>
                <a
                  href={portfolioConfig.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="detail-value"
                >
                  github.com/sashank-karn
                </a>
              </div>
            </div>
          </div>

          {/* Social Icon Buttons Footer */}
          <div className="contact-social-buttons">
            <a
              href={portfolioConfig.social.github}
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              aria-label="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href={portfolioConfig.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              aria-label="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href={`mailto:${portfolioConfig.social.email}`}
              className="social-btn"
              aria-label="Email"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* === RIGHT COLUMN: GLASSMORPHIC CONTACT FORM CARD === */}
        <div className="contact-card-wrapper">
          <form onSubmit={onSubmit} className="contact-glass-card">
            <div className="form-field">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={onChange}
                placeholder="Your Name"
                autoComplete="name"
                maxLength="80"
                required
              />
            </div>

            <div className="form-field">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={onChange}
                placeholder="Your Email"
                autoComplete="email"
                maxLength="254"
                required
              />
            </div>

            <div className="form-field">
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={onChange}
                placeholder="Subject"
                maxLength="120"
              />
            </div>

            <div className="form-field">
              <textarea
                name="message"
                value={formData.message}
                onChange={onChange}
                placeholder="Your Message"
                rows="5"
                maxLength="2000"
                required
              />
            </div>

            {/* Honeypot field for bot protection */}
            <div className="honeypot" aria-hidden="true">
              <input
                name="website"
                value={formData.website}
                onChange={onChange}
                autoComplete="off"
                tabIndex="-1"
              />
            </div>

            <button type="submit" className="btn btn-gold btn-send-full" disabled={isSubmitting}>
              {isSubmitting ? 'Sending Message…' : 'Send Message'}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>

            {status.message && (
              <p className={`form-status ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
