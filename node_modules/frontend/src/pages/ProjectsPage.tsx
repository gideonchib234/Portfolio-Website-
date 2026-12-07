import React from 'react'
import Nav from '../components/Nav'
import SiteFooter from '../components/SiteFooter'
import Projects from '../components/Projects'

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main><Projects /></main>
      <SiteFooter />
    </>
  )
}
