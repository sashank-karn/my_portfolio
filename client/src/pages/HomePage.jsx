import AboutSection from '../sections/AboutSection'
import AchievementsSection from '../sections/AchievementsSection'
import ContactSection from '../sections/ContactSection'
import ExperienceSection from '../sections/ExperienceSection'
import HeroSection from '../sections/HeroSection'
import ProjectsSection from '../sections/ProjectsSection'
import SkillsSection from '../sections/SkillsSection'
import usePortfolioData from '../hooks/usePortfolioData'

function HomePage() {
  const { projects, skills, experience, achievements, isLoading } = usePortfolioData()

  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection skills={skills} isLoading={isLoading} />
      <ProjectsSection projects={projects} isLoading={isLoading} />
      <ExperienceSection experience={experience} isLoading={isLoading} />
      <AchievementsSection achievements={achievements} isLoading={isLoading} />
      <ContactSection />
    </>
  )
}

export default HomePage
