import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import RabbitLogo from './RabbitLogo'
import { useInteractive3D } from '../hooks/useInteractive3D'

const navItems = [
  { label: 'Home', href: '/', id: 'home' },
  { label: 'About', href: '/about', id: 'about' },
  { label: 'Lab', href: '/lab', id: 'lab' },
  { label: 'Projects', href: '/projects', id: 'projects' },
  { label: 'Skills', href: '/skills', id: 'skills' },
  { label: 'Education', href: '/experience', id: 'experience' },
  { label: 'Activities', href: '/achievements', id: 'achievements' },
  { label: 'Currently', href: '/currently', id: 'currently' },
  { label: 'Contact', href: '/contact', id: 'contact' }
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { triggerSectionTransition } = useInteractive3D()
  const toggleRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionFromPath = location.pathname === '/' ? 'home' : location.pathname.slice(1)
    if (navItems.some((item) => item.id === sectionFromPath)) {
      setActiveSection(sectionFromPath)
    }
  }, [location.pathname])

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const handleNavClick = (event, id) => {
    event.preventDefault()
    setIsOpen(false)
    const targetPath = id === 'home' ? '/' : `/${id}`
    navigate(targetPath)
    triggerSectionTransition(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-shell">
        <a
          href="/"
          className="brand"
          aria-label="Go to home section"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <RabbitLogo className="brand-mark" size={34} />
        </a>
        <button
          type="button"
          ref={toggleRef}
          className="menu-toggle"
          onClick={() => setIsOpen((current) => !current)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="primary-navigation" className={`site-nav ${isOpen ? 'open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              {item.label}
              {activeSection === item.id && <span className="nav-dot" />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
