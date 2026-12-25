import { profile, skillGroups, achievements, education } from '../data/portfolio'
import { projects } from '../data/projects'
import SectionHeading from './SectionHeading'

export default function Resume() {
  return (
    <section className="content-section resume-section panel" id="resume" aria-labelledby="resume-title">
      <SectionHeading
        title="Résumé"
        id="resume-title"
        action={<button className="resume-print-button" type="button" onClick={() => window.print()}>Print / Save PDF <span aria-hidden="true">↗</span></button>}
      />

      <div className="resume-content">
        <header className="resume-heading">
          <div>
            <p className="micro-label">COMPUTER SCIENCE &amp; ENGINEERING</p>
            <h2>{profile.name}</h2>
            <p>{profile.degree} · {profile.university}</p>
          </div>
          <div className="resume-contact-lines">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href="https://www.linkedin.com/in/priyanshu-p7/" target="_blank" rel="noreferrer">linkedin.com/in/priyanshu-p7</a>
            <a href="https://github.com/priyanshu-p7" target="_blank" rel="noreferrer">github.com/priyanshu-p7</a>
          </div>
        </header>

        <section className="resume-block" aria-labelledby="resume-summary-title">
          <h3 id="resume-summary-title">Profile</h3>
          <p>Computer Science and Engineering student at Babu Banarasi Das University. Builds full-stack products for student resources, event discovery, and resume feedback, while strengthening foundations in data structures, algorithms, object-oriented programming, databases, operating systems, and computer networks.</p>
        </section>

        <section className="resume-block" aria-labelledby="resume-skills-title">
          <h3 id="resume-skills-title">Technical skills</h3>
          <div className="resume-skill-groups">
            {skillGroups.map((group) => (
              <p key={group.title}><strong>{group.title}</strong><span>{group.items.join(' · ')}</span></p>
            ))}
          </div>
        </section>

        <section className="resume-block" aria-labelledby="resume-projects-title">
          <h3 id="resume-projects-title">Selected projects</h3>
          <div className="resume-project-list">
            {projects.map((project) => (
              <article key={project.id}>
                <h4>{project.name}</h4>
                <p>{project.summary}</p>
                <p className="resume-project-meta">{project.technologies.join(' · ')}</p>
                <div className="resume-project-links">
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo</a>}
                  <a href={project.repository} target="_blank" rel="noreferrer">Source code</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="resume-two-column">
          <section className="resume-block" aria-labelledby="resume-education-title">
            <h3 id="resume-education-title">Education</h3>
            <div className="resume-education-list">
              {education.map((item) => (
                <article key={item.name}>
                  <h4>{item.name}</h4>
                  <p>{item.course} · {item.date}</p>
                  <p className="resume-project-meta">{item.result} · {item.place}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="resume-block" aria-labelledby="resume-achievements-title">
            <h3 id="resume-achievements-title">Achievements</h3>
            <ul className="resume-achievements">
              {achievements.map((item) => <li key={`${item.value}-${item.label}`}><strong>{item.value}</strong> {item.label}</li>)}
            </ul>
          </section>
        </div>
        <p className="resume-privacy-note">This printable résumé uses the public profile details shown on this site.</p>
      </div>
    </section>
  )
}
