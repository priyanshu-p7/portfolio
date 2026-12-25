import { projects } from '../data/projects'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section className="content-section panel" id="projects" aria-labelledby="projects-title">
      <SectionHeading title="Selected projects" id="projects-title" action={<span className="project-count">{String(projects.length).padStart(2, '0')}</span>} />
      <div className="project-list">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
    </section>
  )
}
