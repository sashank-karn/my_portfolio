import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

const Interactive3DContext = createContext(null)

export const SECTION_CONFIGS = {
  home: { id: 'home', label: 'Core Overview', color: '#38bdf8', orbitRadius: 0 },
  about: { id: 'about', label: 'Identity & About', color: '#60a5fa', orbitRadius: 2.8, angle: 0 },
  lab: { id: 'lab', label: 'Engineering Lab', color: '#38bdf8', orbitRadius: 3.3, angle: Math.PI * 0.35 },
  projects: { id: 'projects', label: 'Selected Projects', color: '#34d399', orbitRadius: 3.8, angle: Math.PI * 0.7 },
  skills: { id: 'skills', label: 'Technical Matrix', color: '#a78bfa', orbitRadius: 3.2, angle: Math.PI * 1.05 },
  experience: { id: 'experience', label: 'Education Path', color: '#fbbf24', orbitRadius: 3.6, angle: Math.PI * 1.4 },
  achievements: { id: 'achievements', label: 'Activities', color: '#f472b6', orbitRadius: 3.0, angle: Math.PI * 1.7 },
  contact: { id: 'contact', label: 'Comm Terminal', color: '#2dd4bf', orbitRadius: 4.2, angle: Math.PI * 0.15 }
}

export function Interactive3DProvider({ children }) {
  const [hoveredModule, setHoveredModule] = useState(null)
  const [selectedModule, setSelectedModule] = useState(null)
  const [hoveredProject, setHoveredProject] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeArea, setActiveArea] = useState('software')
  const [interactionState, setInteractionState] = useState('IDLE') // IDLE, HOVER, SELECTING, IMPACT, REVEAL
  const [impactEvent, setImpactEvent] = useState(null)
  const [is3DReady, setIs3DReady] = useState(false)
  const [isWebGLSupported, setIsWebGLSupported] = useState(true)

  const transitionTimerRef = useRef(null)

  // Cinematic "Throw into Core" section transition
  const triggerSectionTransition = useCallback((sectionId) => {
    const config = SECTION_CONFIGS[sectionId] || { id: sectionId, color: '#38bdf8' }
    setSelectedModule(sectionId)
    setInteractionState('SELECTING')

    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current)

    // Phase 1: Module accelerates into the core (320ms)
    transitionTimerRef.current = setTimeout(() => {
      // Phase 2: Impact & Shockwave burst
      setInteractionState('IMPACT')
      setImpactEvent({
        id: sectionId,
        color: config.color,
        timestamp: Date.now(),
        intensity: 1.0
      })

      // Smooth scroll to the HTML section in sync with the impact shockwave
      const targetElement = document.getElementById(sectionId)
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }

      // Phase 3: Reveal / Return to Idle (600ms after impact)
      transitionTimerRef.current = setTimeout(() => {
        setInteractionState('IDLE')
      }, 600)
    }, 320)
  }, [])

  const value = useMemo(
    () => ({
      hoveredModule,
      setHoveredModule,
      selectedModule,
      setSelectedModule,
      hoveredProject,
      setHoveredProject,
      selectedProject,
      setSelectedProject,
      activeArea,
      setActiveArea,
      interactionState,
      setInteractionState,
      impactEvent,
      triggerSectionTransition,
      is3DReady,
      setIs3DReady,
      isWebGLSupported,
      setIsWebGLSupported
    }),
    [
      hoveredModule,
      selectedModule,
      hoveredProject,
      selectedProject,
      activeArea,
      interactionState,
      impactEvent,
      triggerSectionTransition,
      is3DReady,
      isWebGLSupported
    ]
  )

  return (
    <Interactive3DContext.Provider value={value}>
      {children}
    </Interactive3DContext.Provider>
  )
}

export function useInteractive3D() {
  const context = useContext(Interactive3DContext)
  if (!context) {
    return {
      hoveredModule: null,
      setHoveredModule: () => {},
      selectedModule: null,
      setSelectedModule: () => {},
      hoveredProject: null,
      setHoveredProject: () => {},
      selectedProject: null,
      setSelectedProject: () => {},
      activeArea: 'software',
      setActiveArea: () => {},
      interactionState: 'IDLE',
      setInteractionState: () => {},
      impactEvent: null,
      triggerSectionTransition: () => {},
      is3DReady: false,
      setIs3DReady: () => {},
      isWebGLSupported: true,
      setIsWebGLSupported: () => {}
    }
  }
  return context
}

export default useInteractive3D
