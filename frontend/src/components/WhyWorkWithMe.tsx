import React from 'react'

const items = [
  {
    title: 'Full-Stack Development',
    desc: 'Ship end-to-end features using React, Node.js and MongoDB—delivering production-ready applications.'
  },
  {
    title: 'API & Backend Development',
    desc: 'Design and implement RESTful APIs with Express, focusing on clear contracts and maintainability.'
  },
  {
    title: 'Responsive UI Engineering',
    desc: 'Build accessible, responsive interfaces with React and Tailwind for consistent UX across devices.'
  },
  {
    title: 'Authentication & Data Modeling',
    desc: 'Implement JWT-based auth and design MongoDB schemas that balance performance and flexibility.'
  }
]

export default function WhyWorkWithMe(){
  return (
    <section id="about" className="about-section">
      <div className="content-width about-layout">
        <div className="section-intro">
          <p className="eyebrow">A little about me</p>
          <h2>Good work starts with understanding the <span>why.</span></h2>
        </div>
        <div className="about-copy">
          <p>
            I enjoy building products that feel simple on the surface and work
            thoughtfully underneath. I bring a product mindset to full-stack
            development—careful with the details, curious about the problem,
            and focused on making the result genuinely useful.
          </p>
          <p>
            From responsive React interfaces to dependable APIs and data models,
            I like connecting every part of the experience into one coherent whole.
          </p>
        </div>
      </div>
      <div className="content-width value-grid">
        {items.map(i=> (
          <article key={i.title} className="value-card">
            <span className="value-index">0{items.indexOf(i) + 1}</span>
            <h3>{i.title}</h3>
            <p>{i.desc}</p>
          </article>
        ))}
      </div>
      <div className="content-width learning-note">
        <div>
          <p className="eyebrow">How I keep learning</p>
          <h2>Curiosity is part of the craft.</h2>
        </div>
        <p>
          When I meet an unfamiliar concept, I like to take it apart through
          small experiments and compare the results. I keep track of the
          questions that remain, then revisit them after using the technique
          in a real feature.
        </p>
      </div>
    </section>
  )
}
