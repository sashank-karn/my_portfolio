import { Component, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import FallbackBackground from './FallbackBackground'
import ThreeScene from './ThreeScene'
import useReducedMotion from '../../hooks/useReducedMotion'
import { useInteractive3D } from '../../hooks/useInteractive3D'

// Error boundary to catch any WebGL context failure gracefully
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.warn('WebGL Rendering fallback engaged:', error, info)
    if (this.props.onError) {
      this.props.onError()
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

export function PortfolioCanvas() {
  const reducedMotion = useReducedMotion()
  const { setIs3DReady, isWebGLSupported, setIsWebGLSupported } = useInteractive3D()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Detect mobile viewport
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)

    // Check basic WebGL support
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!gl) {
        setIsWebGLSupported(false)
      }
    } catch {
      setIsWebGLSupported(false)
    }

    return () => window.removeEventListener('resize', checkMobile)
  }, [setIsWebGLSupported])

  if (!isWebGLSupported) {
    return <FallbackBackground />
  }

  return (
    <div className="portfolio-canvas-container" aria-hidden="true">
      <WebGLErrorBoundary
        onError={() => setIsWebGLSupported(false)}
        fallback={<FallbackBackground />}
      >
        <Canvas
          dpr={[1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2)]}
          camera={{
            position: [isMobile ? 0 : 1.2, 0.4, isMobile ? 7.0 : 5.4],
            fov: isMobile ? 50 : 45,
            near: 0.1,
            far: 50
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true
          }}
          onCreated={() => setIs3DReady(true)}
          style={{ pointerEvents: 'none' }}
        >
          <ThreeScene reducedMotion={reducedMotion} isMobile={isMobile} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  )
}

export default PortfolioCanvas

