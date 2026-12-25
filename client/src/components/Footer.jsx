import { useState } from 'react'
import { profile } from '../data/portfolio'

const footerColumns = [
  {
    title: 'Explore',
    links: [
      { label: 'About me', href: '/#about' },
      { label: 'Technical skills', href: '/#skills' },
      { label: 'Achievements', href: '/#achievements' },
      { label: 'Education', href: '/#education' },
    ],
  },
  {
    title: 'Projects',
    links: [
      { label: 'BBD College Papers', href: '/projects/bbd-college-papers' },
      { label: 'Eventify', href: '/projects/eventify' },
      { label: 'AI Resume Analyser', href: '/projects/ai-resume-analyser' },
      { label: 'All projects', href: '/#projects' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Résumé', href: '/priyanshu-resume.pdf' },
      { label: 'GitHub activity', href: '/#contributions-title' },
      { label: 'GitHub profile', href: 'https://github.com/priyanshu-p7', external: true },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Email me', href: `mailto:${profile.email}` },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/priyanshu-p7/', external: true },
      { label: 'Codolio', href: 'https://codolio.com/profile/CodeSage_7', external: true },
    ],
  },
]

export default function Footer() {
  const [copyMessage, setCopyMessage] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyMessage('Email copied')
    } catch {
      setCopyMessage('Copy is unavailable here')
    }
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand-block">
            <a className="footer-logo" href="/#top" aria-label={`${profile.name}, back to top`}>pk<span>.</span></a>
            <h2>{profile.name}</h2>
            <p>{profile.tagline}</p>
            <p className="footer-location">{profile.location} <span aria-hidden="true">·</span> Open to entry-level opportunities</p>
            <p className="footer-social-label">Find me online</p>
            <div className="footer-socials" aria-label="Social profiles">
              {profile.links.filter((link) => link.label !== 'Email').map((link) => (
                <a className="footer-social-link" key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} title={link.label}>
                  <span aria-hidden="true">{link.short}</span>
                </a>
              ))}
              <button className="footer-social-link" type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address"><span aria-hidden="true">@</span></button>
            </div>
            <p className="footer-copy-status" aria-live="polite">{copyMessage}</p>
          </div>

          <nav className="footer-navigation" aria-label="Footer navigation">
            {footerColumns.map((column) => (
              <div className="footer-column" key={column.title}>
                <h3>{column.title}</h3>
                {column.links.map((link) => (
                  <a key={link.label} href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined}>
                    {link.label}{link.external && <span aria-hidden="true"> ↗</span>}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="footer-meta">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="/#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">PRIYANSHU</div>
      </div>
    </footer>
  )
}
