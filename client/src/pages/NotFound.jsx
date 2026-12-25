import { Link } from '../components/RouterLink'

export default function NotFound() {
  return <section className="not-found panel"><p className="micro-label">404 / NOT FOUND</p><h1>This page isn’t here.</h1><p>The link may have changed or the page may not exist.</p><Link className="back-link" to="/">← Return to portfolio</Link></section>
}
