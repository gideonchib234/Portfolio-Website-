import React from 'react'
import Nav from '../components/Nav'

export default function ExperiencePage(){
  return (
    <div>
      <Nav />
      <main>
        <section className="container mx-auto px-6 py-12">
          <h1 className="text-2xl font-semibold">Experience</h1>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h3 className="font-medium">Project-Based Experience</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 dark:text-gray-200">
                <li>Built end-to-end MERN applications using <strong>React</strong>, <strong>Node.js</strong> and <strong>MongoDB</strong>, delivering responsive UIs and robust REST APIs.</li>
                <li>Designed RESTful APIs with <strong>Express</strong> and documented endpoints for easy integration with frontend clients and third-party services.</li>
                <li>Implemented JWT-based authentication flows and role-based access control to protect sensitive routes and user data.</li>
              </ul>
            </div>

            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h3 className="font-medium">Frontend & Product Delivery</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 dark:text-gray-200">
                <li>Developed modular, accessible React components with <strong>Tailwind CSS</strong> for consistent, fast UI development.</li>
                <li>Added client-side validation, error handling, and optimistic UI updates to improve UX and reduce server load.</li>
                <li>Deployed projects to Vercel/Render and used Docker for reproducible development environments.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
