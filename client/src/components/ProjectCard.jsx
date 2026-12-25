import { Link } from './RouterLink'

export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <Link className={`project-thumb ${project.tone}`} to={`/projects/${project.id}`} aria-label={`Read about ${project.name}`}><span>{project.mark}</span><i>{String(index + 1).padStart(2, '0')}</i></Link>
      <div className="project-body">
        <div className="project-heading"><div><h3><Link to={`/projects/${project.id}`}>{project.name}</Link></h3><p className="project-subtitle">{project.subtitle}</p></div><div className="project-actions"><a className="project-link" href={project.repository} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source on GitHub`}>GH</a>{project.demo && <a className="project-demo-link" href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}</div></div>
        <p className="project-description">{project.summary}</p>
        <div className="project-stack">{project.technologies.slice(0, 4).map((item) => <span key={item}>{item}</span>)}</div>
        <Link className="project-read-more" to={`/projects/${project.id}`}>Project details <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  )
}
