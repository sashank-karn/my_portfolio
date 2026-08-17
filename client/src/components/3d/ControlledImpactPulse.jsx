import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useInteractive3D } from '../../hooks/useInteractive3D'

export function ControlledImpactPulse({ reducedMotion = false }) {
  const { impactEvent } = useInteractive3D()
  const [pulse, setPulse] = useState(null)
  const ringRef = useRef()

  useEffect(() => {
    if (!impactEvent) return
    setPulse({
      startTime: Date.now() / 1000,
      color: '#f5c542'
    })
  }, [impactEvent])

  useFrame(() => {
    if (reducedMotion || !pulse || !ringRef.current) return

    const now = Date.now() / 1000
    const elapsed = now - pulse.startTime

    if (elapsed > 0.7) {
      ringRef.current.visible = false
      return
    }

    const progress = elapsed / 0.7
    const easeOut = 1 - Math.pow(1 - progress, 3)

    ringRef.current.visible = true
    const scale = 0.3 + easeOut * 3.8
    ringRef.current.scale.set(scale, scale, scale)
    ringRef.current.material.opacity = (1 - easeOut) * 0.55
  })

  if (!pulse) return null

  return (
    <group position={[1.8, -1.5, 0]}>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
        <ringGeometry args={[0.9, 1.0, 48]} />
        <meshBasicMaterial
          color="#f5c542"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

export default ControlledImpactPulse
