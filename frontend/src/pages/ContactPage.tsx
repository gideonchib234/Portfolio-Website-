import React from 'react'
import Nav from '../components/Nav'
import ContactForm from '../components/ContactForm'
import SiteFooter from '../components/SiteFooter'

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="contact-section contact-page">
        <div className="content-width contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">Contact</p>
            <h1>Let’s build something useful.</h1>
            <p>
              I’m open to junior full-stack, MERN and frontend opportunities.
              If you’re working on something interesting, I’d love to hear about it.
            </p>
            <a className="text-link" href="mailto:gideonchib234@gmail.com">
              gideonchib234@gmail.com <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-form-card"><ContactForm /></div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
