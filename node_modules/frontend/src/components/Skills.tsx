import React from 'react'

const groups = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT'] },
  { title: 'Database', items: ['MongoDB', 'Mongoose'] },
  { title: 'DevOps & Tools', items: ['Git', 'GitHub', 'Postman', 'Docker', 'Vercel'] }
]

const foundations = [
  {
    title: 'State & UI behavior',
    description: 'Use React hooks and context to keep shared state understandable as a view changes.'
  },
  {
    title: 'API consumption',
    description: 'Handle pagination, retries, and loading or error states when working with external data.'
  },
  {
    title: 'Performance & delivery',
    description: 'Use lazy loading and bundle awareness, and keep build workflows suitable for continuous integration.'
  }
]

export default function Skills(){
  return (
    <section id="skills" className="skills-section">
      <div className="content-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Tools of the trade</p>
            <h2>My toolkit<span>.</span></h2>
          </div>
          <p>The right tools for thoughtful, end-to-end product work.</p>
        </div>
        <div className="skill-groups">
          {groups.map(g=> (
            <article key={g.title} className="skill-group">
              <h3>{g.title}</h3>
              <div className="skill-list">
                {g.items.map(item=> <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
        <div className="skills-foundations">
          <div className="skills-foundations-heading">
            <p className="eyebrow">Practical foundations</p>
            <h3>What sits behind the toolset</h3>
          </div>
          <div className="skills-foundations-grid">
            {foundations.map(foundation => (
              <article className="foundation-card" key={foundation.title}>
                <h4>{foundation.title}</h4>
                <p>{foundation.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
