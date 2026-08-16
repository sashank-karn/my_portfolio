import { portfolioConfig } from '../data/portfolioConfig'

function HeroSection() {
  return (
    <section id="home" className="hero section">
      <div className="container hero-layout">
        <div className="hero-content">
          <p className="kicker">{portfolioConfig.degree}</p>
          <h1>{portfolioConfig.name}</h1>
          <p className="headline">{portfolioConfig.headline}</p>
          <p className="muted-copy">{portfolioConfig.intro}</p>
          <div className="cta-row">
            <a href="#projects" className="button button-primary">
              {portfolioConfig.cta.projectsLabel}
            </a>
            <a href="#contact" className="button button-secondary">
              {portfolioConfig.cta.contactLabel}
            </a>
            <a
              href={portfolioConfig.social.github}
              className="button button-ghost"
              target="_blank"
              rel="noreferrer"
            >
              {portfolioConfig.cta.githubLabel}
            </a>
          </div>
        </div>
        <aside className="hero-panel">
          <h2>Academic Snapshot</h2>
          <ul>
            <li>
              <span>College</span>
              <strong>{portfolioConfig.college}</strong>
            </li>
            <li>
              <span>Batch</span>
              <strong>{portfolioConfig.batch}</strong>
            </li>
            <li>
              <span>Current</span>
              <strong>{portfolioConfig.currentYear}</strong>
            </li>
            <li>
              <span>CGPA</span>
              <strong>{portfolioConfig.cgpa}</strong>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}

export default HeroSection
