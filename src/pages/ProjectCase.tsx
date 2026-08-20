import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'

export default function ProjectCase(){
  const { slug } = useParams()
  const project = projects.find(p=> p.slug === slug)
  if(!project) return <div className="container mx-auto px-6 py-12">Project not found</div>

  return (
    <div>
      <header className="container mx-auto px-6 py-6">
        <Link to="/" className="text-sm">← Back</Link>
        <h1 className="mt-4 text-2xl font-semibold">{project.name}</h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{project.tagline}</p>
      </header>

      <main className="container mx-auto px-6 py-6">
        <section className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-lg font-medium">Problem</h2>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">[Describe the user problem]</p>

            <h2 className="mt-4 text-lg font-medium">Solution</h2>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">{project.description}</p>

            <h2 className="mt-4 text-lg font-medium">Architecture</h2>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Node/Express API, MongoDB, React/Next.js frontend. [Add diagram]</p>

            <h2 className="mt-4 text-lg font-medium">Challenges & How I Solved Them</h2>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">[ADD CHALLENGES AND SOLUTIONS]</p>
          </div>

          <aside className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
            <h3 className="font-medium">Key Details</h3>
            <p className="mt-2 text-sm"><strong>Tech:</strong> {project.tech.join(', ')}</p>
            <p className="mt-2 text-sm"><strong>My contribution:</strong> {project.contribution}</p>
            <div className="mt-4 flex flex-col gap-2">
              {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="px-3 py-2 border rounded">View on GitHub</a>}
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="px-3 py-2 bg-accent text-white rounded">Live Demo</a>}
            </div>
          </aside>
        </section>
      </main>
    </div>
  )
}
