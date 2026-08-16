import TechChip from './TechChip'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-head">
        <p className="project-status">{project.status || 'Project'}</p>
        <h3>{project.name}</h3>
      </div>
      <p className="project-description">{project.shortDescription}</p>
      <ul className="feature-list">
        {project.keyFeatures.slice(0, 4).map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <div className="chip-wrap">
        {project.technologies.slice(0, 8).map((tech) => (
          <TechChip key={`${project.slug}-${tech}`}>{tech}</TechChip>
        ))}
      </div>
      <div className="project-links">
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="button button-secondary">
          GitHub
        </a>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="button button-ghost"
            aria-label={`Live demo for ${project.name}`}
          >
            Live Demo
          </a>
        ) : (
          <span className="button button-ghost disabled">Live Demo: Coming Soon</span>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
