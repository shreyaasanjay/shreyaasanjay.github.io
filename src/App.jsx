import { useEffect, useState } from 'react'
import Scrapbook from './components/Scrapbook'
import ProjectModal from './components/ProjectModal'
import ExperienceModal from './components/ExperienceModal'
import { experiences, projects, research, skillGroups } from './data/portfolio'
import './App.css'

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedExperience, setSelectedExperience] = useState(null)
  const [activePage, setActivePage] = useState(() => {
    const page = window.location.hash.slice(1)
    return ['projects', 'research'].includes(page) ? page : 'home'
  })

  useEffect(() => {
    function syncPage() {
      const page = window.location.hash.slice(1)
      setActivePage(['projects', 'research'].includes(page) ? page : 'home')
    }

    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  return (
    <main className="site-shell">
      <header className="portfolio-toolbar">
        <div className="portfolio-toolbar__identity">
          <a className="portfolio-toolbar__title" href="#home">
            <img className="portfolio-toolbar__logo" src="/logo.avif" alt="" />
            <span className="portfolio-toolbar__name">Shreyaa Sanjay</span>
            <span className="portfolio-toolbar__decoration" aria-hidden="true"> ✿ · ✿ · ✿ · ✿ · ✿ · ✿ · ✿ · ✿ · ✿</span>
          </a>
        </div>
        <nav className="portfolio-toolbar__pages" aria-label="Portfolio pages">
          <a href="#home" aria-current={activePage === 'home' ? 'page' : undefined}>Home/Experience</a>
          <a href="#projects" aria-current={activePage === 'projects' ? 'page' : undefined}>Projects</a>
          <a href="#research" aria-current={activePage === 'research' ? 'page' : undefined}>Research</a>
        </nav>
      </header>

      <Scrapbook
        experiences={experiences}
        projects={projects}
        research={research}
        skillGroups={skillGroups}
        onProjectOpen={setSelectedProject}
        onExperienceOpen={setSelectedExperience}
        activePage={activePage}
      />
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      {selectedExperience && <ExperienceModal experience={selectedExperience} onClose={() => setSelectedExperience(null)} />}
    </main>
  )
}

export default App
