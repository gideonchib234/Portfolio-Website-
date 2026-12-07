import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="content-width hero-grid">
        <div className="hero-copy">
          <p className="availability"><span /> Open to opportunities</p>
          <p className="eyebrow">Full-stack developer · React & Node.js</p>
          <h1>Thoughtful software.<br /><span>Built for real life.</span></h1>
          <p className="hero-description">
            I’m Ugwu Gideon, a developer who turns complex ideas into clear,
            reliable web experiences—from the first interface to the data behind it.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="button button-primary">Explore my work <span aria-hidden="true">↘</span></Link>
            <Link to="/about" className="button button-secondary">More about me</Link>
          </div>
          <div className="social-links">
            <a href="https://github.com/gideonchib234" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/ugwu-gideon-82441b254/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Code and web development illustration">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="code-window">
            <div className="window-bar">
              <div className="window-dots"><i /><i /><i /></div>
              <span>developer.ts</span>
              <span className="window-menu">•••</span>
            </div>
            <div className="code-content">
              <p><span className="code-muted">01</span> <span className="code-purple">const</span> developer = {'{'}</p>
              <p><span className="code-muted">02</span> &nbsp; name: <span className="code-green">'Gideon'</span>,</p>
              <p><span className="code-muted">03</span> &nbsp; focus: <span className="code-green">'Full-stack'</span>,</p>
              <p><span className="code-muted">04</span> &nbsp; builds: [</p>
              <p><span className="code-muted">05</span> &nbsp;&nbsp; <span className="code-green">'Great experiences'</span>,</p>
              <p><span className="code-muted">06</span> &nbsp;&nbsp; <span className="code-green">'Reliable systems'</span></p>
              <p><span className="code-muted">07</span> &nbsp; ]</p>
              <p><span className="code-muted">08</span> {'}'}</p>
            </div>
            <div className="window-status"><span /> Ready to build <span className="status-right">UTF-8</span></div>
          </div>
          <div className="art-note"><span className="note-icon">✳</span><span>From concept<br />to confident launch</span></div>
          <div className="hero-stamp"><span>CRAFTED WITH</span><strong>curiosity</strong><span>& care</span></div>
        </div>
      </div>
    </section>
  )
}
