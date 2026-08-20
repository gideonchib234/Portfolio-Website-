import React from 'react'
import Nav from '../components/Nav'
import Skills from '../components/Skills'

export default function SkillsPage(){
  return (
    <div>
      <Nav />
      <main>
        <section className="container mx-auto px-6 py-12">
          <h1 className="text-2xl font-semibold">Skills</h1>
          <div className="mt-6">
            <Skills />
          </div>
        </section>
      </main>
    </div>
  )
}
