import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const [apiAvailable, setApiAvailable] = useState(false)
  const [databaseConnected, setDatabaseConnected] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    fetch('/api/health').then((response) => response.json()).then((health) => {
      setApiAvailable(health.status === 'ok')
      setDatabaseConnected(health.database === 'connected')
    }).catch(() => setApiAvailable(false))
  }, [])

  async function submitContact(event) {
    event.preventDefault()
    setSending(true)
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!response.ok) throw new Error('Contact API unavailable')
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    } catch {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n${form.email}`)}`
    } finally { setSending(false) }
  }

  const connectionText = apiAvailable && databaseConnected ? 'API & database connected' : apiAvailable ? 'API online · database offline' : 'Contact by email'
  return (
    <section className="content-section contact-section panel" id="contact" aria-labelledby="contact-title">
      <SectionHeading title="Get in touch" id="contact-title" action={<span className={`connection-state ${apiAvailable && databaseConnected ? 'connected' : ''}`}><i /> {connectionText}</span>} />
      <p className="contact-copy">I’m looking for an entry-level software development opportunity and welcome thoughtful project conversations.</p>
      <form className="contact-form" onSubmit={submitContact}>
        <div className="contact-fields"><label>Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" /></label><label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label></div>
        <label>Message<textarea required rows="3" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="What would you like to talk about?" /></label>
        <div className="contact-actions"><button type="submit" disabled={sending}>{sent ? 'Message sent ✓' : sending ? 'Sending…' : 'Send message ↗'}</button>{sent && <span className="success-note">Thanks for reaching out.</span>}</div>
      </form>
    </section>
  )
}
