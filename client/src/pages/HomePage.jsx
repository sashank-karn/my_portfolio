import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import AboutSection from '../sections/AboutSection'
import AchievementsSection from '../sections/AchievementsSection'
import ContactSection from '../sections/ContactSection'
import CurrentlySection from '../sections/CurrentlySection'
import EngineeringLabSection from '../sections/EngineeringLabSection'
import ExperienceSection from '../sections/ExperienceSection'
import HeroSection from '../sections/HeroSection'
import ProjectsSection from '../sections/ProjectsSection'
import SkillsSection from '../sections/SkillsSection'
import usePortfolioData from '../hooks/usePortfolioData'

function HomePage() {
  const { projects, skills, experience, achievements, isLoading } = usePortfolioData()
  const location = useLocation()

  useEffect(() => {
    const sectionId = location.pathname.replace('/', '') || 'home'
    const target = document.getElementById(sectionId)

    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.pathname])

  return (
    <>
      <HeroSection />
      <AboutSection />
      <EngineeringLabSection projects={projects} />
      <ProjectsSection projects={projects} isLoading={isLoading} />
      <SkillsSection skills={skills} isLoading={isLoading} />
      <ExperienceSection experience={experience} isLoading={isLoading} />
      <AchievementsSection achievements={achievements} isLoading={isLoading} />
      <CurrentlySection />
      <ContactSection />
    </>
  )
}

export default HomePage
