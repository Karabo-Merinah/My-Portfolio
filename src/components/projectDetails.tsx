import type { Project } from '../types/Project'
import '../styles/ProjectDetails.css'

interface ProjectDetailsProps {
  project: Project
}

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <div className="project-details">
      <div className="project-image">
        <p>{project.name}</p>
      </div>
      <div className="project-information">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <p className="project-technologies">{project.technologies.join(' · ')} </p>
      </div>
    </div>
  )
}