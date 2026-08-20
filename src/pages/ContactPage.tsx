import React from 'react'
import Nav from '../components/Nav'
import ContactForm from '../components/ContactForm'

export default function ContactPage(){
  return (
    <div>
      <Nav />
      <main>
        <section className="container mx-auto px-6 py-12">
          <h1 className="text-2xl font-semibold">Contact</h1>
          <p className="mt-2">Email: gideonchib234@gmail.com</p>
          <div className="mt-4">
            <ContactForm />
          </div>
        </section>
      </main>
    </div>
  )
}
