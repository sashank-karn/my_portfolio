import AboutSection from '../sections/AboutSection'
import AchievementsSection from '../sections/AchievementsSection'
import ContactSection from '../sections/ContactSection'
import ExperienceSection from '../sections/ExperienceSection'
import HeroSection from '../sections/HeroSection'
import ProjectsSection from '../sections/ProjectsSection'
import SkillsSection from '../sections/SkillsSection'
import usePortfolioData from '../hooks/usePortfolioData'

function HomePage() {
  const { projects, skills, experience, achievements, isLoading, error } = usePortfolioData()

  return (
    <>
      <HeroSection />
      <AboutSection />
      {error ? (
        <section className="section">
          <div className="container">
            <p className="api-warning">
              API data is currently unavailable. Check backend connection and MongoDB setup.
            </p>
          </div>
        </section>
      ) : null}
      <SkillsSection skills={skills} isLoading={isLoading} />
      <ProjectsSection projects={projects} isLoading={isLoading} />
      <ExperienceSection experience={experience} isLoading={isLoading} />
      <AchievementsSection achievements={achievements} isLoading={isLoading} />
      <ContactSection />
    </>
  )
}

export default HomePage
