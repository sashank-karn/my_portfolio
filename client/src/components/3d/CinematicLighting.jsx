import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useInteractive3D } from '../../hooks/useInteractive3D'

export function CinematicLighting({ reducedMotion = false }) {
  const sunFlareRef = useRef()
  const impactLightRef = useRef()
  const { pointer } = useThree()
  const { interactionState } = useInteractive3D()

  useFrame((state, delta) => {
    if (reducedMotion) return
    const time = state.clock.getElapsedTime()

    // Gentle sun flare breathing
    if (sunFlareRef.current) {
      sunFlareRef.current.intensity = THREE.MathUtils.damp(
        sunFlareRef.current.intensity,
        1.8 + Math.sin(time * 0.8) * 0.2,
        3,
        delta
      )
    }

    // Impact flash
    if (impactLightRef.current) {
      const isImpact = interactionState === 'IMPACT'
      const target = isImpact ? 4.0 : 0.0
      impactLightRef.current.intensity = THREE.MathUtils.damp(
        impactLightRef.current.intensity,
        target,
        8,
        delta
      )
    }
  })

  return (
    <group name="cinematic-lighting-rig">
      {/* Cool dark navy ambient undertone */}
      <ambientLight color="#0c121e" intensity={1.1} />

      {/* === PRIMARY GOLDEN HOUR KEY LIGHT (from upper-left like reference) === */}
      <directionalLight
        ref={sunFlareRef}
        position={[-8, 7, 5]}
        intensity={1.8}
        color="#ffd080"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={25}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />

      {/* === SECONDARY WARM FILL from right === */}
      <directionalLight
        position={[6, 4, 3]}
        intensity={0.6}
        color="#e8c080"
      />

      {/* === REAR RIM LIGHT for silhouette definition === */}
      <directionalLight
        position={[0, 3, -8]}
        intensity={0.45}
        color="#b88a50"
      />

      {/* === UNDERLIGHT warm bounce === */}
      <pointLight
        position={[0, -1.0, 2]}
        intensity={0.4}
        distance={8}
        decay={2}
        color="#d4940a"
      />

      {/* === SUN FLARE POINT (bright warm glow from upper-left) === */}
      <pointLight
        position={[-7, 5, 4]}
        intensity={2.5}
        distance={18}
        decay={2}
        color="#ffc040"
      />

      {/* === ATMOSPHERIC DEPTH LIGHTS (distant warm glows) === */}
      <pointLight
        position={[-4, 0.5, -5]}
        intensity={0.3}
        distance={8}
        decay={2}
        color="#e8a040"
      />
      <pointLight
        position={[5, 0.5, -5]}
        intensity={0.25}
        distance={7}
        decay={2}
        color="#d4940a"
      />

      {/* Impact flash light */}
      <pointLight
        ref={impactLightRef}
        position={[1.8, 0.5, 0]}
        intensity={0}
        distance={14}
        decay={2}
        color="#f5c542"
      />
    </group>
  )
}

export default CinematicLighting
