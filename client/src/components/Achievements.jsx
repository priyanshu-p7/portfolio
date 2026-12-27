import { achievements } from '../data/portfolio'

export default function Achievements() {
  return (
    <section className="content-section panel" id="achievements" aria-labelledby="achievements-title">
      <div className="panel-heading-row"><h2 className="panel-title" id="achievements-title">Achievements</h2><span className="project-count">{String(achievements.length).padStart(2, '0')} highlights</span></div>
      <div className="achievement-metrics">
        <div><strong>400+</strong><span>coding problems solved</span></div>
        <div><strong>Rank 1</strong><span>CSE department, second year</span></div>
        <div><strong>1511</strong><span>peak LeetCode rating</span></div>
      </div>
      <ul className="highlights-list">{achievements.map((item) => <li key={`${item.value}-${item.label}`}><span>{item.value}</span> {item.label}</li>)}</ul>
    </section>
  )
}
