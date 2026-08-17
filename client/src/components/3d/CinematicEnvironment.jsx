import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function CinematicEnvironment({ reducedMotion = false, isMobile = false }) {
  const platformRingsRef = useRef()
  const posX = isMobile ? 0 : 2.2

  // Concentric ring detail segments
  const segments = useMemo(() => {
    const items = []
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2
      items.push({ angle, x: Math.cos(angle) * 3.0, z: Math.sin(angle) * 3.0 })
    }
    return items
  }, [])

  // Pedestals around edge
  const pedestals = useMemo(() => {
    const items = []
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      items.push({
        x: Math.cos(angle) * 4.2,
        z: Math.sin(angle) * 4.2,
        angle,
        h: 0.3 + (i % 3) * 0.2
      })
    }
    return items
  }, [])

  useFrame((state, delta) => {
    if (reducedMotion || !platformRingsRef.current) return
    platformRingsRef.current.rotation.y += delta * 0.03
  })

  return (
    <group name="cinematic-environment" position={[posX, -2.0, 0]}>
      {/* Dark navy atmosphere fog */}
      <fog attach="fog" args={['#07090e', 8, 22]} />

      {/* Lower foundation tier */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <cylinderGeometry args={[4.8, 5.4, 0.35, 48]} />
        <meshStandardMaterial color="#0a0e18" roughness={0.75} metalness={0.85} />
      </mesh>

      {/* Mid platform tier */}
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <cylinderGeometry args={[3.8, 4.2, 0.4, 48]} />
        <meshStandardMaterial color="#0e1420" roughness={0.6} metalness={0.9} />
      </mesh>

      {/* Outer gold ring channel */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[3.6, 3.8, 64]} />
        <meshStandardMaterial
          color="#d4a04a"
          emissive="#d4a04a"
          emissiveIntensity={0.5}
          roughness={0.3}
          metalness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Concentric glow rings on platform surface */}
      <group ref={platformRingsRef}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <ringGeometry args={[2.6, 2.72, 64]} />
          <meshStandardMaterial
            color="#c9872e"
            emissive="#d4a04a"
            emissiveIntensity={0.8}
            roughness={0.25}
            metalness={0.85}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <ringGeometry args={[1.5, 1.6, 64]} />
          <meshStandardMaterial
            color="#d4a04a"
            emissive="#f5c542"
            emissiveIntensity={1.2}
            roughness={0.2}
            metalness={0.85}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <ringGeometry args={[0.5, 0.65, 64]} />
          <meshStandardMaterial
            color="#f5c542"
            emissive="#f5c542"
            emissiveIntensity={1.8}
            roughness={0.15}
            metalness={0.8}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Radial segmentation plates */}
      {segments.map((seg, idx) => (
        <mesh
          key={`seg-${idx}`}
          position={[seg.x, 0.02, seg.z]}
          rotation={[0, -seg.angle, 0]}
        >
          <boxGeometry args={[0.06, 0.04, 0.6]} />
          <meshStandardMaterial color="#0a0e16" roughness={0.7} metalness={0.9} />
        </mesh>
      ))}

      {/* Edge pedestals */}
      {pedestals.map((p, idx) => (
        <group key={`ped-${idx}`} position={[p.x, p.h / 2 - 0.2, p.z]} rotation={[0, -p.angle, 0]}>
          <mesh>
            <boxGeometry args={[0.35, p.h, 0.5]} />
            <meshStandardMaterial color="#0e1420" roughness={0.6} metalness={0.85} />
          </mesh>
          <mesh position={[0, p.h / 2 + 0.02, 0]}>
            <boxGeometry args={[0.15, 0.03, 0.22]} />
            <meshStandardMaterial
              color="#d4a04a"
              emissive="#d4a04a"
              emissiveIntensity={0.4}
              roughness={0.3}
              metalness={0.9}
            />
          </mesh>
        </group>
      ))}

      {/* Center upward glow */}
      <pointLight position={[0, 0.5, 0]} color="#d4a04a" intensity={2.0} distance={7} decay={2} />
    </group>
  )
}

export default CinematicEnvironment
