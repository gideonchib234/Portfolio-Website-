import React from 'react'
import Nav from '../components/Nav'
import SiteFooter from '../components/SiteFooter'

const experience = [
  {
    title: 'Full-stack application development',
    points: [
      <>Built end-to-end MERN applications with <strong>React</strong>, <strong>Node.js</strong> and <strong>MongoDB</strong>, delivering responsive UIs and REST APIs.</>,
      <>Designed RESTful APIs with <strong>Express</strong> and documented endpoints for frontend clients and third-party integrations.</>,
      <>Implemented JWT-based authentication flows and role-based access control for protected routes.</>
    ]
  },
  {
    title: 'Frontend & product delivery',
    points: [
      <>Developed modular, accessible React components with <strong>Tailwind CSS</strong>.</>,
      <>Added client-side validation and error handling to make key user flows more dependable.</>,
      <>Deployed projects to Vercel and Render, and used Docker for reproducible development environments.</>
    ]
  }
]

export default function ExperiencePage() {
  return (
    <>
      <Nav />
      <main className="experience-section">
        <div className="content-width">
          <div className="page-lead">
            <p className="eyebrow">Experience</p>
            <h1>Learning by building<span>.</span></h1>
            <p>Hands-on experience shipping full-stack features, from interface details through API design and data modeling.</p>
          </div>
          <div className="experience-grid">
            {experience.map((item, index) => (
              <article className="experience-card" key={item.title}>
                <span className="value-index">0{index + 1}</span>
                <h2>{item.title}</h2>
                <ul>
                  {item.points.map((point, pointIndex) => <li key={pointIndex}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <section className="experience-context">
            <p className="eyebrow">Project-based experience</p>
            <h2>Working through open-ended briefs.</h2>
            <p>
              These builds have started with an open brief, so I’ve had to turn
              broad goals into a realistic feature set, choose an order of work,
              and make trade-offs when time or scope was limited.
            </p>
          </section>
          <a className="button button-primary experience-resume" href="/resume.pdf" download>
            Download résumé <span aria-hidden="true">↓</span>
          </a>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
