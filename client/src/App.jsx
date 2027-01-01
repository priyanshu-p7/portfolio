import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Overview from './components/Overview'
import GitHubContributions from './components/GitHubContributions'
import About from './components/About'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BbdCollegePapers from './pages/projects/BbdCollegePapers'
import Eventify from './pages/projects/Eventify'
import AiResumeAnalyser from './pages/projects/AiResumeAnalyser'
import habitracker from './pages/projects/habitracker'
import NotFound from './pages/NotFound'

const projectRoutes = {
  '/projects/bbd-college-papers': { title: 'BBD College Papers', Component: BbdCollegePapers },
  '/projects/eventify': { title: 'Eventify', Component: Eventify },
  '/projects/ai-resume-analyser': { title: 'AI Resume Analyser', Component: AiResumeAnalyser },
  '/projects/habitracker': { title: 'Habit Tracker', Component: habitracker },
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light')
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('portfolio-theme', theme) }, [theme])
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  // Support the current plural URL and older singular /project/:id links.
  const projectMatch = path.match(/^\/projects?\/([^/]+)$/)
  const route = projectMatch ? projectRoutes[`/projects/${projectMatch[1]}`] : projectRoutes[path]
  const isProjectPage = Boolean(route)
  const isNotFound = path !== '/' && !isProjectPage
  const Page = route?.Component

  document.title = route ? `${route.title} — Priyanshu Kumar Prasad` : isNotFound ? 'Page not found — Priyanshu Kumar Prasad' : 'Priyanshu Kumar Prasad — Portfolio'

  return (
    <div className="page-frame" id="top">
      <Navbar isProjectPage={isProjectPage || isNotFound} theme={theme} onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
      <main>
        {isProjectPage ? <Page /> : isNotFound ? <NotFound /> : <>
          <Hero />
          <Overview />
          <GitHubContributions />
          <About />
          <Skills />
          <Achievements />
          <Projects />
          <Education />
          <Contact />
        </>}
      </main>
      <Footer />
    </div>
  )
}
