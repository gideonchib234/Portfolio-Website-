import React from 'react'
import { Link } from 'react-router-dom'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <span>© {new Date().getFullYear()} Ugwu Gideon Chibuikem</span>
        <Link to="/contact">Get in touch ↗</Link>
      </div>
    </footer>
  )
}
