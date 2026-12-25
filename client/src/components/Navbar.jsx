import { profile } from '../data/portfolio'

export default function Navbar({ isProjectPage = false, theme = 'light', onToggleTheme = () => {} }) {
  const home = isProjectPage ? '/' : ''
  return (
    <header className="site-header">
      <a className="site-mark" href={`${home}#top`} aria-label={`${profile.name}, top of page`}>pk<span>.</span></a>
      <nav aria-label="Page navigation">
        <a href={`${home}#about`}>About</a>
        <a href={`${home}#projects`}>Projects</a>
        <a href={`${home}#education`}>Education</a>
        <a href={`${home}#contact`}>Contact</a>
      </nav>
      {/* <a className="header-status" href={`${home}#contact`}><span /> Open to roles</a> */}
      <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? '☾' : '☀'}</button>
    </header>
  )
}
