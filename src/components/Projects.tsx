import React from 'react'
import { projects } from '../data/projects'
import { Link } from 'react-router-dom'

export default function Projects(){
  return (
    <section id="projects" className="container mx-auto px-6 py-12">
      <h2 className="text-xl font-semibold">Featured Projects</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(p=> (
          <article key={p.slug} className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-medium">{p.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{p.tagline}</p>
                <p className="mt-3 text-sm text-gray-700 dark:text-gray-200">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map(t=> <span key={t} className="px-2 py-1 text-xs border rounded">{t}</span>)}
                </div>
                <div className="mt-4 flex gap-2">
                  <Link to={`/projects/${p.slug}`} className="px-3 py-2 border rounded">Case Study</Link>
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="px-3 py-2 border rounded">GitHub</a>}
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="px-3 py-2 bg-accent text-white rounded">Live Demo</a>}
                </div>
              </div>
              <div className="w-32 h-20 bg-gray-100 dark:bg-gray-700 rounded flex items-center justify-center text-xs text-gray-500">Screenshot</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
