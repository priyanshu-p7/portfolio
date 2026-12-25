import { skillGroups } from '../data/portfolio'

export default function Skills() {
  return (
    <section className="content-section panel" id="skills" aria-labelledby="skills-title">
      <div className="panel-heading-row"><h2 className="panel-title" id="skills-title">Technical skills &amp; tools</h2></div>
      <div className="skills-grid">
        {skillGroups.map((group) => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-list">{group.items.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div></div>)}
      </div>
    </section>
  )
}
