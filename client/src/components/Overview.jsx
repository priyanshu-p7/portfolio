import { profile } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Overview() {
  const rows = [
    ['Currently', 'B.Tech Computer Science & Engineering student'],
    ['University', `${profile.university} · CGPA ${profile.cgpa}`],
    ['Location', profile.location],
  ]
  return (
    <section className="overview panel" aria-labelledby="overview-title">
      <SectionHeading title="Overview" id="overview-title" />
      <div className="overview-list">{rows.map(([key, value]) => <div key={key}><span className="overview-key">{key}</span><span>{value}</span></div>)}</div>
      <div className="social-links" aria-label="Social links">
        {profile.links.map((link) => <a className="social-icon-button" key={link.label} href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'} aria-label={link.label} title={link.label}><span aria-hidden="true">{link.short}</span></a>)}
        <a className="resume-button" href="/MyResume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
      </div>
    </section>
  )
}
