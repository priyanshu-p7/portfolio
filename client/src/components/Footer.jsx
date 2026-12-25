import { profile } from '../data/portfolio'

export default function Footer() {
  return <footer className="site-footer"><div className="footer-signature" aria-label="Priyanshu Kumar Prasad">Priyanshu<span>.</span></div><div className="footer-rule"/><nav className="footer-links" aria-label="Footer links"><a href="/#about">About</a><a href="/#projects">Projects</a><a href="https://github.com/priyanshu-p7" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a><a href="https://www.linkedin.com/in/priyanshu-p7/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a><a href={`mailto:${profile.email}`} aria-label="Email">@</a><a href="/#top" aria-label="Back to top">↑</a></nav><p>© {new Date().getFullYear()} {profile.name}</p></footer>
}
