import React from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Nav from '../components/Nav'
import SiteFooter from '../components/SiteFooter'
import { projects } from '../data/projects'

export default function ProjectCase() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)

  if (!project) return <Navigate to="/projects" replace />

  return (
    <>
      <Nav />
      <main className="project-case-page">
        <div className="content-width">
          <Link to="/projects" className="text-link case-back">← All projects</Link>
          <div className="case-heading">
            <p className="eyebrow">Project case study</p>
            <h1>{project.name}<span>.</span></h1>
            <p>{project.tagline}</p>
          </div>
          {project.image && (
            <img className="case-image" src={project.image} alt={`${project.name} project preview`} />
          )}
          <div className="case-content">
            <section>
              <p className="eyebrow">Overview</p>
              <h2>What it does</h2>
              <p>{project.description}</p>
              <h2>Key features</h2>
              <ul className="case-features">
                {project.features.map(feature => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
            <aside className="case-details">
              <h2>Project details</h2>
              <p>{project.contribution}</p>
              {project.tech.length > 0 && (
                <>
                  <h3>Built with</h3>
                  <div className="project-tech">
                    {project.tech.map(technology => <span key={technology}>{technology}</span>)}
                  </div>
                </>
              )}
              <div className="case-link-actions">
                {project.github ? (
                  <a className="button button-primary case-github" href={project.github} target="_blank" rel="noreferrer">
                    GitHub repository <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <button className="button button-primary case-github case-link-disabled" type="button" disabled title="Add the repository URL to this project in src/data/projects.ts">
                    GitHub repository <span aria-hidden="true">↗</span>
                  </button>
                )}
                {project.demo && project.demo !== '#' ? (
                  <a className="button button-secondary case-demo" href={project.demo} target="_blank" rel="noreferrer">
                    Live website <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <button className="button button-secondary case-demo case-link-disabled" type="button" disabled title="Add the live website URL to this project in src/data/projects.ts">
                    Live website <span aria-hidden="true">↗</span>
                  </button>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
