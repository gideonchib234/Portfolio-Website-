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
    <section id="about" className="container mx-auto px-6 py-12">
      <h2 className="text-xl font-semibold">Why Work With Me</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map(i=> (
          <div key={i.title} className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
            <h3 className="font-medium">{i.title}</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
