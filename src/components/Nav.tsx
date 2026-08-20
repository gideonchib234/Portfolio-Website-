import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav() {
  const [open, setOpen] = React.useState(false)
  const [dark, setDark] = React.useState(() =>
    typeof window !== 'undefined' ? !!document.documentElement.classList.contains('dark') : false
  )

  React.useEffect(() => {
    if (dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <header className="sticky top-0 backdrop-blur bg-white/60 dark:bg-gray-900/60 border-b border-gray-200 dark:border-gray-800 z-40">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-semibold text-xl">
            Ugwu Gideon
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/skills" className="hover:underline">Skills</Link>
          <Link to="/projects" className="hover:underline">Projects</Link>
          <Link to="/experience" className="hover:underline">Experience</Link>
          <a href="https://github.com/gideonchib234" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
          <a href="https://www.linkedin.com/in/ugwu-gideon-82441b254/" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
          <button onClick={() => setDark(!dark)} aria-label="Toggle theme" className="ml-2 px-3 py-1 rounded-md border">
            {dark ? 'Light' : 'Dark'}
          </button>
          <a href="/resume.pdf" download className="ml-3 inline-block bg-accent text-white px-4 py-2 rounded-md">Resume</a>
        </nav>

        <div className="md:hidden flex items-center">
          <button onClick={() => setDark(!dark)} className="p-2 mr-2 border rounded">{dark ? 'Light' : 'Dark'}</button>
          <button onClick={() => setOpen(!open)} aria-label="Open menu" className="p-2 border rounded">☰</button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-3">
            <Link to="/about">About</Link>
            <Link to="/skills">Skills</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/experience">Experience</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      )}
    </header>
  )
}
