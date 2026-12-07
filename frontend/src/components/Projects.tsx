import React from 'react'
import { projects } from '../data/projects'
import { Link } from 'react-router-dom'

export default function Projects(){
  return (
    <section id="work" className="work-section">
      <div className="content-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Things I’ve been building<span>.</span></h2>
          </div>
          <p>A few full-stack projects shaped by real product needs.</p>
        </div>
        <div className="project-grid">
        {projects.map(p=> (
          <article key={p.slug} className="project-card">
            <div className="project-image">
              {p.image && <img src={p.image} alt={`${p.name} project preview`} />}
              <span className="project-number">{String(projects.indexOf(p) + 1).padStart(2, '0')}</span>
            </div>
            <div className="project-details">
              <p className="project-kicker">{p.tagline}</p>
              <div className="project-title-row">
                <h3>{p.name}</h3>
              </div>
              <p className="project-description">{p.description}</p>
              {p.tech.length > 0 && (
                <div className="project-tech">
                  {p.tech.map(t=> <span key={t}>{t}</span>)}
                </div>
              )}
              <Link to={`/projects/${p.slug}`} className="text-link project-case-link">View case study <span aria-hidden="true">↗</span></Link>
              {(p.github || (p.demo && p.demo !== '#')) && (
                <div className="project-actions">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="project-action">
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {p.demo && p.demo !== '#' && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="project-action project-action-primary">
                      Live website <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
        </div>
      </div>
    </section>
  )
}
