import { useInteractive3D } from '../hooks/useInteractive3D'
import { portfolioConfig } from '../data/portfolioConfig'

const systemCards = [
  {
    id: 'software',
    num: '01',
    title: 'Software Engineering',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  },
  {
    id: 'ai',
    num: '02',
    title: 'AI / ML',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    )
  },
  {
    id: 'iot',
    num: '03',
    title: 'IoT',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" strokeWidth="3" />
      </svg>
    )
  },
  {
    id: 'embedded',
    num: '04',
    title: 'Embedded Systems',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </svg>
    )
  }
]

function EngineeringLabSection() {
  const { activeArea, setActiveArea } = useInteractive3D()

  return (
    <section id="lab" className="lab-section section" aria-labelledby="lab-heading">
      <div className="container lab-container">
        {/* === LEFT CONTENT ZONE === */}
        <div className="lab-content">
          <span className="lab-kicker">ENGINEERING LAB</span>
          <h2 id="lab-heading" className="lab-title">
            Where the <br />
            <span className="text-accent">pieces connect.</span>
          </h2>
          <p className="lab-subtitle">
            These are the core systems I work with and keep returning to when I build and learn.
          </p>

          {/* === 2X2 SYSTEM CARDS GRID WITH CENTRAL CONNECTOR === */}
          <div className="system-network-wrapper">
            {/* SVG Connecting Lines */}
            <svg className="network-svg-lines" viewBox="0 0 440 260" aria-hidden="true">
              {/* Center to Top-Left */}
              <path
                d="M 220 130 C 180 130, 160 80, 120 80"
                className={`network-line ${activeArea === 'software' ? 'active' : ''}`}
              />
              {/* Center to Top-Right */}
              <path
                d="M 220 130 C 260 130, 280 80, 320 80"
                className={`network-line ${activeArea === 'ai' ? 'active' : ''}`}
              />
              {/* Center to Bottom-Left */}
              <path
                d="M 220 130 C 180 130, 160 180, 120 180"
                className={`network-line ${activeArea === 'iot' ? 'active' : ''}`}
              />
              {/* Center to Bottom-Right */}
              <path
                d="M 220 130 C 260 130, 280 180, 320 180"
                className={`network-line ${activeArea === 'embedded' ? 'active' : ''}`}
              />
              {/* Node connection dots */}
              <circle cx="120" cy="80" r="3.5" className="network-dot" />
              <circle cx="320" cy="80" r="3.5" className="network-dot" />
              <circle cx="120" cy="180" r="3.5" className="network-dot" />
              <circle cx="320" cy="180" r="3.5" className="network-dot" />
            </svg>

            {/* Central Node Badge */}
            <div className="network-center-node">
              <span>systems</span>
            </div>

            {/* 4 Cards Grid */}
            <div className="system-cards-grid">
              {systemCards.map((card) => {
                const isActive = activeArea === card.id
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`system-card ${card.id} ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveArea(card.id)}
                    onMouseEnter={() => setActiveArea(card.id)}
                    aria-pressed={isActive}
                  >
                    <div className="card-top">
                      <span className="card-num">{card.num}</span>
                    </div>
                    <div className="card-body">
                      <span className="card-title">{card.title}</span>
                      <div className="card-icon">{card.icon}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Social Footer */}
          <div className="lab-social-footer">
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
      </div>
    </section>
  )
}

export default EngineeringLabSection
