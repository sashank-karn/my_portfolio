import CameraRig from './CameraRig'
import CinematicCore from './CinematicCore'
import CinematicEnvironment from './CinematicEnvironment'
import CinematicLighting from './CinematicLighting'
import ControlledImpactPulse from './ControlledImpactPulse'
import GuidedDataConduits from './GuidedDataConduits'

export function ThreeScene({ reducedMotion = false, isMobile = false }) {
  return (
    <>
      <CameraRig reducedMotion={reducedMotion} isMobile={isMobile} />
      <CinematicLighting reducedMotion={reducedMotion} />
      <CinematicEnvironment reducedMotion={reducedMotion} />
      <CinematicCore reducedMotion={reducedMotion} isMobile={isMobile} />
      <GuidedDataConduits reducedMotion={reducedMotion} isMobile={isMobile} />
      <ControlledImpactPulse reducedMotion={reducedMotion} />
    </>
  )
}

export default ThreeScene
