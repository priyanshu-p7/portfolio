import { Link } from './RouterLink'
import { projects } from '../data/projects'

export default function ProjectDetail({ project }) {
  const projectIndex = projects.findIndex((item) => item.id === project.id)
  const nextProject = projects[(projectIndex + 1) % projects.length]
  return (
    <article className="project-detail panel">
      <Link className="back-link" to="/#projects">← All projects</Link>
      <div className="detail-intro">
        <div className={`detail-mark ${project.tone}`} aria-hidden="true">{project.mark}</div>
        <div><p className="micro-label">PROJECT / {project.technologies.slice(0, 2).join(' · ')}</p><h1>{project.name}</h1><p className="detail-subtitle">{project.subtitle}</p></div>
      </div>
      <div className="detail-body">
        <section aria-labelledby="detail-overview"><h2 id="detail-overview">Overview</h2><p>{project.description}</p></section>
        <section aria-labelledby="detail-work"><h2 id="detail-work">What it includes</h2><ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></section>
        {project.workflow && <section aria-labelledby="detail-workflow"><h2 id="detail-workflow">Workflow &amp; implementation</h2><ul>{project.workflow.map((step) => <li key={step}>{step}</li>)}</ul></section>}
        <section aria-labelledby="detail-tech"><h2 id="detail-tech">Technologies</h2><div className="detail-tech-list">{project.technologies.map((tech) => <span className="skill-chip" key={tech}>{tech}</span>)}</div></section>
      </div>
      <div className="detail-links">
        {project.demo && <a className="detail-primary-link" href={project.demo} target="_blank" rel="noreferrer">Open live demo ↗</a>}
        <a className={project.demo ? 'detail-secondary-link' : 'detail-primary-link'} href={project.repository} target="_blank" rel="noreferrer">View source on GitHub ↗</a>
      </div>
      <div className="detail-navigation"><Link to="/#projects">← Back to selected projects</Link><Link to={`/projects/${nextProject.id}`}>Next: {nextProject.name} →</Link></div>
    </article>
  )
}
