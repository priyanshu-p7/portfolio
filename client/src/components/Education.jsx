import { education } from '../data/portfolio'

export default function Education() {
  return (
    <section className="content-section panel" id="education" aria-labelledby="education-title">
      <h2 className="panel-title" id="education-title">Education</h2>
      <div className="education-list">{education.map((item) => <article className="education-item" key={item.name}><span className="timeline-dot" /><div><div className="education-heading"><h3>{item.name}</h3><span>{item.date}</span></div><p>{item.course}</p><p className="education-detail">{item.result} · {item.place}</p></div></article>)}</div>
    </section>
  )
}
