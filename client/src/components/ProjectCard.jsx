import { useEffect, useState } from 'react'
import TechChip from './TechChip'
import { useInteractive3D } from '../hooks/useInteractive3D'

function ProjectCard({ project }) {
  const { hoveredProject, setHoveredProject, selectedProject, setSelectedProject } = useInteractive3D()
  const [isExpanded, setIsExpanded] = useState(false)
  const detailsId = `project-${project.slug}-details`

  const isHighlighted = hoveredProject === project.slug || selectedProject === project.slug

  useEffect(() => {
    if (selectedProject === project.slug) {
      setIsExpanded(true)
    }
  }, [selectedProject, project.slug])

  return (
    <article
      id={`project-${project.slug}-card`}
      className={`project-card ${isHighlighted ? 'active-3d-highlight' : ''}`}
      onMouseEnter={() => setHoveredProject(project.slug)}
      onMouseLeave={() => {
        if (hoveredProject === project.slug) {
          setHoveredProject(null)
        }
      }}
      onFocus={() => setHoveredProject(project.slug)}
      onBlur={() => {
        if (hoveredProject === project.slug) {
          setHoveredProject(null)
        }
      }}
    >
      <div className="project-card-head">
        <p className="project-status">{project.status || 'Project'}</p>
        <h3>{project.name}</h3>
      </div>
      <div className="project-purpose">
        <p className="project-label">Purpose</p>
        <p className="project-description">{project.shortDescription}</p>
      </div>
      <div className="chip-wrap">
        {project.technologies.slice(0, 8).map((tech) => (
          <TechChip key={`${project.slug}-${tech}`}>{tech}</TechChip>
        ))}
      </div>
      <button
        type="button"
        className="project-toggle"
        onClick={() => {
          setIsExpanded((current) => !current)
          if (!isExpanded) {
            setSelectedProject(project.slug)
          }
        }}
        aria-expanded={isExpanded}
        aria-controls={detailsId}
      >
        {isExpanded ? 'Show less' : 'Read the build notes'} <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
      </button>
      {isExpanded ? (
        <div id={detailsId} className="project-details">
          <p className="project-label">What I built</p>
          <p>{project.longDescription}</p>
          {project.keyFeatures.length ? (
            <ul className="feature-list">
              {project.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
      {project.githubUrl || project.liveUrl ? (
        <div className="project-links">
          {project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="button button-secondary">
              View source
            </a>
          ) : null}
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
          ) : null}
        </div>
      ) : null}
    </article>
  )
}

export default ProjectCard
