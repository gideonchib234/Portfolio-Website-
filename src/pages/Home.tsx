import React from 'react'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import WhyWorkWithMe from '../components/WhyWorkWithMe'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import ContactForm from '../components/ContactForm'

export default function Home(){
  return (
    <div>
      <Nav />
      <main>
        <Hero />
        <WhyWorkWithMe />
        <Skills />
        <Projects />
        <section id="experience" className="container mx-auto px-6 py-12">
          <h2 className="text-xl font-semibold">Experience</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h3 className="font-medium">Project-Based Experience</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 dark:text-gray-200">
                <li>Built end-to-end MERN applications using <strong>React</strong>, <strong>Node.js</strong> and <strong>MongoDB</strong>, delivering responsive UIs and robust REST APIs. [ADD PROJECT RESULT]</li>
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

        <section id="engineering-highlights" className="container mx-auto px-6 py-12">
          <h2 className="text-xl font-semibold">Engineering Highlights</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h4 className="font-medium">REST API Design</h4>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Design clear resource-oriented endpoints, versioning, and consistent error responses using Express and Mongoose.</p>
            </div>

            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h4 className="font-medium">Authentication</h4>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">JWT-based auth, secure token storage, password hashing, and protected route middleware.</p>
            </div>

            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h4 className="font-medium">Database Modeling</h4>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Schema design with MongoDB/Mongoose focusing on indexes, relations, and query efficiency.</p>
            </div>

            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h4 className="font-medium">Error Handling</h4>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Centralized error middleware, structured logs, and user-friendly client messages.</p>
            </div>

            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h4 className="font-medium">Form Validation</h4>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Client and server-side validation patterns to prevent bad data and improve UX.</p>
            </div>

            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h4 className="font-medium">State Management</h4>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Component-driven state using React hooks and context for predictable UI state.</p>
            </div>

            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h4 className="font-medium">API Integration</h4>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Integrate REST APIs with fetch/axios and handle retries, caching and pagination.</p>
            </div>

            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h4 className="font-medium">Responsive Design</h4>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Mobile-first layouts, accessible markup and fluid components for broad device coverage.</p>
            </div>

            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-800">
              <h4 className="font-medium">Performance & CI</h4>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Optimized bundles, lazy-loading, and CI-friendly builds for reliable deployments.</p>
            </div>
          </div>
        </section>

        <section id="resume" className="container mx-auto px-6 py-12">
          <h2 className="text-xl font-semibold">Resume</h2>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">Download a concise resume highlighting relevant MERN experience, projects, and contact details.</p>
          <a href="#" className="mt-4 inline-block px-4 py-2 bg-accent text-white rounded">Download Resume</a>
        </section>

        <section id="contact" className="container mx-auto px-6 py-12">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-sm">Email: gideonchib234@gmail.com</p>
          <div className="mt-4">
            <ContactForm />
          </div>
        </section>
      </main>
    </div>
  )
}
