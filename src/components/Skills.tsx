import React from 'react'

const groups = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT'] },
  { title: 'Database', items: ['MongoDB', 'Mongoose'] },
  { title: 'DevOps & Tools', items: ['Git', 'GitHub', 'Postman', 'Docker', 'Vercel'] }
]

export default function Skills(){
  return (
    <section id="skills" className="container mx-auto px-6 py-12">
      <h2 className="text-xl font-semibold">Technical Skills</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {groups.map(g=> (
          <div key={g.title} className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
            <h4 className="font-medium">{g.title}</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {g.items.map(item=> (
                <span key={item} className="px-3 py-1 text-sm border rounded-full text-gray-700 dark:text-gray-200">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
