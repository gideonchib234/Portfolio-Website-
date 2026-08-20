import React from 'react'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import WhyWorkWithMe from '../components/WhyWorkWithMe'

export default function About(){
  return (
    <div>
      <Nav />
      <main>
        <Hero />
        <WhyWorkWithMe />
        <section className="container mx-auto px-6 py-12">
          <h2 className="text-xl font-semibold">About Me</h2>
          <p className="mt-4 text-gray-700 dark:text-gray-200">I'm a MERN-stack developer focused on building accessible, performant web applications with clear engineering tradeoffs and measurable outcomes. I enjoy shipping features, mentoring teammates, and improving developer experience through automation and reliable tooling.</p>
        </section>
      </main>
    </div>
  )
}
