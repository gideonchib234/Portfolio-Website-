import { Navigate, Route, Routes } from 'react-router-dom'
import About from './pages/About'
import ContactPage from './pages/ContactPage'
import ExperiencePage from './pages/ExperiencePage'
import Home from './pages/Home'
import ProjectCase from './pages/ProjectCase'
import ProjectsPage from './pages/ProjectsPage'
import SkillsPage from './pages/SkillsPage'

export default function App() {
  return (
    <div className="site-shell">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectCase />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
