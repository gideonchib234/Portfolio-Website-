import React from 'react'

export default function Hero() {
  return (
    <section className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div>
        <p className="text-sm text-accent font-medium">MERN Stack Developer</p>
        <h1 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight">I build production-ready web applications with modern JavaScript technologies.</h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-xl">
          MERN Stack Developer focused on building reliable, responsive and production-ready web applications. Seeking Junior Full-Stack / MERN / Frontend roles.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#projects" className="px-4 py-2 bg-accent text-white rounded-md">View Projects</a>
          <a href="#resume" className="px-4 py-2 border rounded-md">Download Resume</a>
          <a href="#contact" className="px-4 py-2 border rounded-md">Contact Me</a>
          <a href="https://github.com/gideonchib234" target="_blank" rel="noreferrer" className="px-3 py-2 border rounded-md">GitHub</a>
          <a href="https://www.linkedin.com/in/ugwu-gideon-82441b254/" target="_blank" rel="noreferrer" className="px-3 py-2 border rounded-md">LinkedIn</a>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <div className="w-full max-w-md p-4 border border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-gray-800 shadow-sm">
          <div className="font-mono text-sm text-gray-700 dark:text-gray-200">$ npm run start</div>
          <div className="mt-3 bg-white dark:bg-gray-900 p-4 rounded">
            <pre className="text-xs overflow-auto">{
`> Starting app...
> Listening on http://localhost:3000
Ready.`
}</pre>
          </div>
        </div>
      </div>
    </section>
  )
}
