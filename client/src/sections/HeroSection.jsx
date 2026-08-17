import { useNavigate } from 'react-router-dom'
import { portfolioConfig } from '../data/portfolioConfig'
import { useInteractive3D } from '../hooks/useInteractive3D'

const hudCards = [
  { id: 'ai', icon: '🤖', title: 'AI / ML', subtitle: 'Intelligence Systems', pos: 'top-right' },
  { id: 'iot', icon: '🔌', title: 'IoT', subtitle: 'Connected Devices', pos: 'top-left' },
  { id: 'embedded', icon: '⚡', title: 'Embedded', subtitle: 'Hardware Systems', pos: 'mid-right' },
  { id: 'software', icon: '💻', title: 'Software', subtitle: 'Full Stack', pos: 'bottom-left' }
]

function HeroSection() {
  const { setActiveArea } = useInteractive3D()
  const navigate = useNavigate()

  return (
    <section id="home" className="hero section">
      <div className="container hero-container">
        {/* === LEFT CONTENT ZONE (LAYER 2) === */}
        <div className="hero-content">
          {/* Top Badges */}
          <div className="hero-badges">
            <span className="badge badge-gold">{portfolioConfig.currentYear}</span>
            <span className="badge badge-live">
              <span className="live-dot" /> 3D Workspace Live
            </span>
          </div>

          {/* Huge Stacked Name */}
          <h1 className="hero-title">
            <span className="name-line">Sashank</span>
            <span className="name-line">Karn</span>
          </h1>

          {/* Subheadline */}
          <p className="hero-headline">{portfolioConfig.headline}</p>

          {/* Description */}
          <p className="hero-intro">{portfolioConfig.intro}</p>

          {/* CTA Buttons */}
          <div className="hero-cta-group">
            <a href="/projects" onClick={(event) => {
              event.preventDefault()
              navigate('/projects')
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }} className="btn btn-gold">
              {portfolioConfig.cta.projectsLabel}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a href="/contact" onClick={(event) => {
              event.preventDefault()
              navigate('/contact')
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }} className="btn btn-outline">
              {portfolioConfig.cta.contactLabel}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </a>
          </div>

          {/* Social Links Footer */}
          <div className="hero-social-footer">
            <span className="social-label">Connect with me</span>
            <div className="social-icon-row">
              <a
                href={portfolioConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="GitHub Profile"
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
                aria-label="LinkedIn Profile"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href={`mailto:${portfolioConfig.social.email || 'sashank071@gmail.com'}`}
                className="social-btn"
                aria-label="Email Contact"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* === TECHNICAL HUD OVERLAY CARDS (RIGHT 3D ZONE) === */}
        <div className="hero-hud-overlay" aria-hidden="true">
          {hudCards.map((hud) => (
            <div
              key={hud.id}
              className={`hud-card hud-${hud.pos}`}
              onMouseEnter={() => setActiveArea(hud.id)}
            >
              <div className="hud-header">
                <span className="hud-icon">{hud.icon}</span>
                <span className="hud-title">{hud.title}</span>
              </div>
              <span className="hud-subtitle">{hud.subtitle}</span>
            </div>
          ))}
        </div>

        {/* === SCROLL TO EXPLORE (BOTTOM CENTER) === */}
        <div className="hero-scroll-indicator">
          <div className="mouse-icon">
            <div className="mouse-wheel" />
          </div>
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
