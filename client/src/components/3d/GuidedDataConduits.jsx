import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function GuidedDataConduits({ reducedMotion = false, isMobile = false }) {
  const dustRef = useRef()

  // Sparse warm atmospheric dust particles
  const dustCount = isMobile ? 25 : 50
  const dustPositions = useMemo(() => {
    const pos = new Float32Array(dustCount * 3)
    for (let i = 0; i < dustCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = Math.random() * 6 - 1.0
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12
    }
    return pos
  }, [dustCount])

  // Firefly / ember-like warm particles floating upward
  const emberCount = isMobile ? 12 : 24
  const embersRef = useRef()
  const emberData = useMemo(() => {
    const pos = new Float32Array(emberCount * 3)
    const velocities = []
    for (let i = 0; i < emberCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = Math.random() * 4 - 2
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8
      velocities.push({
        vy: 0.08 + Math.random() * 0.12,
        vx: (Math.random() - 0.5) * 0.03,
        resetY: -2 + Math.random() * 0.5
      })
    }
    return { positions: pos, velocities }
  }, [emberCount])

  useFrame((state, delta) => {
    if (reducedMotion) return

    // Slow dust rotation
    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.01
    }

    // Ember particles drift upward (like warm embers from the reference)
    if (embersRef.current) {
      const posAttr = embersRef.current.geometry.attributes.position
      const arr = posAttr.array

      for (let i = 0; i < emberCount; i++) {
        const vel = emberData.velocities[i]
        arr[i * 3] += vel.vx * delta * 10
        arr[i * 3 + 1] += vel.vy * delta * 8

        // Reset when reaching top
        if (arr[i * 3 + 1] > 5) {
          arr[i * 3] = (Math.random() - 0.5) * 10
          arr[i * 3 + 1] = vel.resetY
          arr[i * 3 + 2] = (Math.random() - 0.5) * 8
        }
      }

      posAttr.needsUpdate = true
    }
  })

  return (
    <group name="atmosphere-particles">
      {/* Sparse warm dust */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={dustPositions.length / 3}
            array={dustPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#c9a84c"
          transparent
          opacity={0.3}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      {/* Warm embers / fireflies floating upward */}
      <points ref={embersRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={emberData.positions.length / 3}
            array={emberData.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.06 : 0.08}
          color="#f5c542"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  )
}

export default GuidedDataConduits
