export default function SectionHeading({ title, action, id }) {
  return <div className="panel-heading-row"><h2 className="panel-title" id={id}>{title}</h2>{action}</div>
}
