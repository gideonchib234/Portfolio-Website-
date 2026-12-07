import React from 'react'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import SiteFooter from '../components/SiteFooter'

const workingPrinciples = [
  {
    title: 'Make progress visible',
    description: 'Break larger tasks into useful milestones and share updates before anyone has to ask.'
  },
  {
    title: 'Ask before assuming',
    description: 'Bring questions forward while a decision is still easy to change, and investigate unknowns together.'
  },
  {
    title: 'Leave a useful handoff',
    description: 'Capture decisions and remaining loose ends so the next person can continue without retracing every step.'
  }
]

export default function Home() {
  return (
    <>
      <Nav />
      <main className="home-main">
        <Hero />
        <section className="working-style-section">
          <div className="content-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Working style</p>
                <h2>Good collaboration is built into the process<span>.</span></h2>
              </div>
              <p>A few habits that help a team stay in sync as the work takes shape.</p>
            </div>
            <div className="working-style-grid">
              {workingPrinciples.map((principle, index) => (
                <article className="working-style-card" key={principle.title}>
                  <span className="value-index">0{index + 1}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
