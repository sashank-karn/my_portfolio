import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useInteractive3D } from '../hooks/useInteractive3D'

const railItems = [
  { num: '01', id: 'home', label: 'Home', path: '/' },
  { num: '02', id: 'about', label: 'About', path: '/about' },
  { num: '03', id: 'lab', label: 'Lab', path: '/lab' },
  { num: '04', id: 'projects', label: 'Projects', path: '/projects' },
  { num: '05', id: 'skills', label: 'Skills', path: '/skills' },
  { num: '06', id: 'experience', label: 'Education', path: '/experience' },
  { num: '07', id: 'achievements', label: 'Activities', path: '/achievements' },
  { num: '08', id: 'currently', label: 'Currently', path: '/currently' },
  { num: '09', id: 'contact', label: 'Contact', path: '/contact' }
]

export function SectionRail() {
  const [activeSection, setActiveSection] = useState('home')
  const { triggerSectionTransition } = useInteractive3D()
  const navigate = useNavigate()

  useEffect(() => {
    const sections = railItems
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
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.3, 0.6] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleRailClick = (event, item) => {
    event.preventDefault()
    navigate(item.path)
    triggerSectionTransition(item.id)
    const el = document.getElementById(item.id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav className="global-section-rail" aria-label="Section quick jump">
      <div className="rail-track">
        {railItems.map((item) => {
          const isActive = activeSection === item.id
          return (
            <a
              key={item.id}
              href={item.path}
              onClick={(e) => handleRailClick(e, item)}
              className={`rail-item ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'true' : undefined}
            >
              <span className="rail-num">{item.num}</span>
              {isActive && <span className="rail-active-indicator">⦿</span>}
              <span className="rail-label">{item.label}</span>
            </a>
          )
        })}
      </div>
    </nav>
  )
}

export default SectionRail
