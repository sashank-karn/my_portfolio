import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'

function ProjectsSection({ projects = [], isLoading = false }) {

  const featured = projects.filter((project) => project.isFeatured)
  const secondary = projects.filter((project) => !project.isFeatured)

  return (
    <section id="projects" className="section section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Engineering Work"
          description="Selected projects showing software, AI and hardware crossover."
        />

        {isLoading ? <p className="muted-copy">Loading projects...</p> : null}

        <div className="projects-grid">
          {featured.map((project) => (
            <ProjectCard key={project._id || project.slug} project={project} />
          ))}
        </div>

        {secondary.length > 0 ? (
          <div className="secondary-projects">
            <h3>Additional Projects</h3>
            <ul>
              {secondary.map((project) => (
                <li key={project._id || project.slug}>
                  <strong>{project.name}</strong>: {project.shortDescription}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default ProjectsSection
