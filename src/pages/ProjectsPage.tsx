import React from 'react'
import Nav from '../components/Nav'
import Projects from '../components/Projects'

export default function ProjectsPage(){
  return (
    <div>
      <Nav />
      <main>
        <section className="container mx-auto px-6 py-12">
          <h1 className="text-2xl font-semibold">Projects</h1>
          <div className="mt-6">
            <Projects />
          </div>
        </section>
      </main>
    </div>
  )
}
