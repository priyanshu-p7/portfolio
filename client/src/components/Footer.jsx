import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top"><div><a className="footer-mark" href="/#top">pk<span>.</span></a><p>Thanks for stopping by. I’m always happy to meet people building useful things.</p></div><a className="footer-contact" href={`mailto:${profile.email}`}>Say hello <span>↗</span></a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Priyanshu Kumar Prasad</span><div><a href="https://github.com/priyanshu-p7" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/priyanshu-p7/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="/#top">Back to top ↑</a></div></div>
    </footer>
  )
}
