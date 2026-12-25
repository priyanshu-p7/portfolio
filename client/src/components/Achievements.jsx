import { achievements } from '../data/portfolio'

export default function Achievements() {
  return (
    <section className="content-section panel" id="achievements" aria-labelledby="achievements-title">
      <h2 className="panel-title" id="achievements-title">Achievements</h2>
      <ul className="highlights-list">{achievements.map((item) => <li key={`${item.value}-${item.label}`}><span>{item.value}</span> {item.label}</li>)}</ul>
    </section>
  )
}
