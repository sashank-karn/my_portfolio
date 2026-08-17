import { useEffect, useRef, useState } from 'react'

// Global scroll state object that can be read synchronously inside R3F useFrame loops
export const globalScrollState = {
  progress: 0,
  targetProgress: 0,
  scrollY: 0,
  maxScroll: 1,
  activeSectionIndex: 0,
  sectionProgress: 0,
  velocity: 0
}

export function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const lastScrollY = useRef(0)

  useEffect(() => {
    let animationFrameId = null

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const maxScroll = Math.max(totalHeight, 1)
      const rawProgress = Math.min(Math.max(scrollY / maxScroll, 0), 1)

      globalScrollState.scrollY = scrollY
      globalScrollState.maxScroll = maxScroll
      globalScrollState.targetProgress = rawProgress
      globalScrollState.velocity = scrollY - lastScrollY.current
      lastScrollY.current = scrollY

      // Update React state throttled to animation frames for non-canvas components
      if (!animationFrameId) {
        animationFrameId = window.requestAnimationFrame(() => {
          setScrollProgress(rawProgress)
          globalScrollState.progress = rawProgress
          animationFrameId = null
        })
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return scrollProgress
}

export default useScrollProgress
