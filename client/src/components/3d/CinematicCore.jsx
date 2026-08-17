import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useInteractive3D } from '../../hooks/useInteractive3D'

export function CinematicCore({ reducedMotion = false, isMobile = false }) {
  const groupRef = useRef()
  const nucleusRef = useRef()
  const cageRef = useRef()
  const chassisRef = useRef()
  const ring1Ref = useRef()
  const ring2Ref = useRef()
  const ring3Ref = useRef()
  const coreLightRef = useRef()

  const { interactionState, activeArea } = useInteractive3D()
  const { pointer } = useThree()
  const posX = isMobile ? 0 : 1.8

  // Small detail satellite nodes along orbital rings
  const ringNodes = useMemo(() => {
    const items = []
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      items.push({
        x: Math.cos(angle) * 1.55,
        y: Math.sin(angle) * 1.55,
        size: i % 2 === 0 ? 0.055 : 0.035
      })
    }
    return items
  }, [])

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime()
    if (!groupRef.current) return

    if (!reducedMotion) {
      // Subtle organic mouse parallax
      const targetRotX = -pointer.y * 0.08
      const targetRotY = pointer.x * 0.1
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 2, delta)
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 2, delta)

      // Smooth levitation hovering above platform
      groupRef.current.position.y = Math.sin(time * 0.9) * 0.06 + 0.35

      // Inner glowing nucleus rotation + pulse
      if (nucleusRef.current) {
        const isImpact = interactionState === 'IMPACT'
        const pulse = 1.0 + Math.sin(time * 2.2) * 0.05
        const targetScale = isImpact ? 1.25 : pulse
        nucleusRef.current.scale.setScalar(THREE.MathUtils.damp(nucleusRef.current.scale.x, targetScale, 4, delta))
        nucleusRef.current.rotation.y += delta * 0.3
        nucleusRef.current.rotation.x += delta * 0.18
      }

      // Outer mechanical chassis slow spin
      if (chassisRef.current) {
        chassisRef.current.rotation.y -= delta * 0.12
        chassisRef.current.rotation.z += delta * 0.06
      }

      // Geodesic wireframe cage counter-rotation
      if (cageRef.current) {
        cageRef.current.rotation.y += delta * 0.16
        cageRef.current.rotation.x -= delta * 0.08
      }

      // Thin orbital rings rotating on different axes
      if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.22
      if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.18
      if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.14

      // Core point light breathing
      if (coreLightRef.current) {
        const isImpact = interactionState === 'IMPACT'
        const target = isImpact ? 5.0 : (2.4 + Math.sin(time * 2.0) * 0.5)
        coreLightRef.current.intensity = THREE.MathUtils.damp(coreLightRef.current.intensity, target, 5, delta)
      }
    }
  })

  const goldMat = { color: '#d4a04a', roughness: 0.2, metalness: 0.95 }
  const darkMetal = { color: '#16120e', roughness: 0.35, metalness: 0.9 }
  const warmGlow = { color: '#f5c542', emissive: '#d4940a', emissiveIntensity: 2.0, roughness: 0.15, metalness: 0.4 }

  return (
    <group ref={groupRef} position={[posX, 0.35, 0]}>
      {/* === LAYER 1: Glowing Golden Geometric Energy Nucleus === */}
      <group ref={nucleusRef}>
        {/* Hot white/gold inner point */}
        <mesh>
          <icosahedronGeometry args={[0.22, 0]} />
          <meshBasicMaterial color="#fffbe6" />
        </mesh>
        {/* Warm faceted amber energy shell */}
        <mesh>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#f5c542"
            emissive="#f5c542"
            emissiveIntensity={2.5}
            roughness={0.15}
            metalness={0.3}
          />
        </mesh>
      </group>

      {/* === LAYER 2: Geodesic Wireframe Cage === */}
      <group ref={cageRef}>
        <mesh>
          <icosahedronGeometry args={[0.68, 1]} />
          <meshStandardMaterial
            {...goldMat}
            wireframe
            transparent
            opacity={0.65}
          />
        </mesh>
      </group>

      {/* === LAYER 3: Dark Metallic Chassis Structure === */}
      <group ref={chassisRef}>
        <mesh>
          <dodecahedronGeometry args={[0.92, 0]} />
          <meshStandardMaterial {...darkMetal} />
        </mesh>
        {/* Gold segment trims */}
        <mesh>
          <torusGeometry args={[0.95, 0.03, 12, 32]} />
          <meshStandardMaterial {...goldMat} />
        </mesh>
      </group>

      {/* === LAYER 4: Mechanical Orbital Rings === */}
      <group ref={ring1Ref}>
        <mesh rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.52, 0.025, 16, 64]} />
          <meshStandardMaterial
            color="#2a2016"
            emissive="#d4a04a"
            emissiveIntensity={0.6}
            roughness={0.25}
            metalness={0.9}
          />
        </mesh>
        {/* Orbital satellite spheres */}
        {ringNodes.slice(0, 4).map((n, i) => (
          <mesh key={i} position={[n.x, n.y * 0.5, n.y * 0.866]} rotation={[Math.PI / 3, 0.2, 0]}>
            <sphereGeometry args={[n.size, 12, 12]} />
            <meshStandardMaterial {...warmGlow} />
          </mesh>
        ))}
      </group>

      <group ref={ring2Ref}>
        <mesh rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[1.78, 0.02, 16, 64]} />
          <meshStandardMaterial
            color="#1c1610"
            emissive="#f5c542"
            emissiveIntensity={0.5}
            roughness={0.3}
            metalness={0.9}
          />
        </mesh>
        {/* Orbital satellite sphere */}
        <mesh position={[1.78, 0, 0]} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial {...warmGlow} />
        </mesh>
      </group>

      <group ref={ring3Ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.05, 0.016, 16, 64]} />
          <meshStandardMaterial
            color="#3d2e1c"
            emissive="#d4a04a"
            emissiveIntensity={0.4}
            roughness={0.4}
            metalness={0.85}
            transparent
            opacity={0.75}
          />
        </mesh>
      </group>

      {/* === Dynamic Point Light inside Core === */}
      <pointLight
        ref={coreLightRef}
        color="#f5c542"
        intensity={2.6}
        distance={14}
        decay={2}
      />
      <pointLight
        color="#ffd080"
        intensity={1.2}
        distance={6}
        decay={2}
        position={[0, 0.8, 0]}
      />
    </group>
  )
}

export default CinematicCore
