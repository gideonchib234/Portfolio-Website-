import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav() {
  const [open, setOpen] = React.useState(false)
  const [dark, setDark] = React.useState(() => localStorage.getItem('theme') === 'dark')

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <header className="site-header">
      <div className="content-width nav-inner">
        <Link to="/" className="brand" aria-label="Ugwu Gideon home" onClick={() => setOpen(false)}>
          <span className="brand-mark">G</span>
          <span>Ugwu Gideon<span className="brand-period">.</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/contact" className="nav-contact">Let’s talk <span aria-hidden="true">↗</span></Link>
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
            title={`Switch to ${dark ? 'light' : 'dark'} mode`}
          >
            <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
            <span>{dark ? 'Light' : 'Dark'}</span>
          </button>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/projects" onClick={() => setOpen(false)}>Projects</Link>
          <Link to="/skills" onClick={() => setOpen(false)}>Skills</Link>
          <Link to="/experience" onClick={() => setOpen(false)}>Experience</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <a href="/resume.pdf" download onClick={() => setOpen(false)}>Download resume</a>
        </nav>
      )}
    </header>
  )
}
