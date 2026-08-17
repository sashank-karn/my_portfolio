import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { globalScrollState } from '../../hooks/useScrollProgress'

export function CameraRig({ reducedMotion = false, isMobile = false }) {
  const { camera, pointer } = useThree()
  const lookAtTarget = useRef(new THREE.Vector3(1.2, -0.2, 0))
  const currentLookAt = useRef(new THREE.Vector3(1.2, -0.2, 0))

  useFrame((state, delta) => {
    const p = globalScrollState.targetProgress || 0

    // Desktop framing: camera at X ~ 1.2, Y ~ 0.5, Z ~ 5.6
    let basePathX = isMobile ? 0.0 : 1.2
    let basePathY = isMobile ? 0.8 : 0.4
    let basePathZ = isMobile ? 7.0 : 5.4

    let targetLookX = isMobile ? 0.0 : 1.2
    let targetLookY = isMobile ? 0.0 : -0.2
    let targetLookZ = 0.0

    if (p < 0.25) {
      // Hero
      const t = p / 0.25
      basePathX = THREE.MathUtils.lerp(isMobile ? 0.0 : 1.2, isMobile ? 0.0 : 1.0, t)
      basePathY = THREE.MathUtils.lerp(0.4, 0.3, t)
      basePathZ = THREE.MathUtils.lerp(isMobile ? 7.0 : 5.4, isMobile ? 6.6 : 5.0, t)
    } else if (p < 0.5) {
      // About & Lab
      const t = (p - 0.25) / 0.25
      basePathX = THREE.MathUtils.lerp(isMobile ? 0.0 : 1.0, isMobile ? 0.0 : 1.2, t)
      basePathY = THREE.MathUtils.lerp(0.3, 0.5, t)
      basePathZ = THREE.MathUtils.lerp(isMobile ? 6.6 : 5.0, isMobile ? 6.4 : 4.8, t)
    } else if (p < 0.75) {
      // Projects & Skills
      const t = (p - 0.5) / 0.25
      basePathX = THREE.MathUtils.lerp(isMobile ? 0.0 : 1.2, isMobile ? 0.0 : 0.9, t)
      basePathY = THREE.MathUtils.lerp(0.5, 0.3, t)
      basePathZ = THREE.MathUtils.lerp(isMobile ? 6.4 : 4.8, isMobile ? 6.6 : 5.2, t)
    } else {
      // Contact
      const t = (p - 0.75) / 0.25
      basePathX = THREE.MathUtils.lerp(isMobile ? 0.0 : 0.9, isMobile ? 0.0 : 1.1, t)
      basePathY = THREE.MathUtils.lerp(0.3, 0.4, t)
      basePathZ = THREE.MathUtils.lerp(isMobile ? 6.6 : 5.2, isMobile ? 6.8 : 5.4, t)
    }

    // Subtle parallax
    const parallaxStrength = reducedMotion || isMobile ? 0.02 : 0.14
    const targetCamX = basePathX + pointer.x * parallaxStrength
    const targetCamY = basePathY + pointer.y * (parallaxStrength * 0.5)
    const targetCamZ = basePathZ

    // Smoothly damp camera coordinates
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 2.5, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 2.5, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 2.5, delta)

    // Smoothly damp lookAt target
    lookAtTarget.current.set(targetLookX, targetLookY, targetLookZ)
    currentLookAt.current.x = THREE.MathUtils.damp(currentLookAt.current.x, lookAtTarget.current.x, 3.0, delta)
    currentLookAt.current.y = THREE.MathUtils.damp(currentLookAt.current.y, lookAtTarget.current.y, 3.0, delta)
    currentLookAt.current.z = THREE.MathUtils.damp(currentLookAt.current.z, lookAtTarget.current.z, 3.0, delta)

    camera.lookAt(currentLookAt.current)
  })

  return null
}

export default CameraRig
