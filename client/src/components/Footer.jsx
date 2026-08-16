import { portfolioConfig } from '../data/portfolioConfig'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          {year} {portfolioConfig.name}. Built with MERN for a cross-domain engineering portfolio.
        </p>
        <div className="footer-links">
          <a href={portfolioConfig.social.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={portfolioConfig.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${portfolioConfig.social.email}`}>Email</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
