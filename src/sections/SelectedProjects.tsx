import ProjectDetails from '../components/ProjectDetails'
import { projects } from '../constants/projects'
import '../styles/SelectedProjects.css'

export default function SelectedProjects() {
  return (
    <div className="selected-projects" id="work">

      <div className="projects-heading">
        <h2>Selected work.</h2>
        <p>A collection of ideas brought to life through code.</p>
      </div>

      <div className="featured-project">
        <ProjectDetails project={projects[0]} />
      </div>

      <div className="other-projects">
        {projects.slice(1).map((project) => (
          <ProjectDetails key={project.id} project={project} />
        ))}
      </div>

    </div>
  )
}