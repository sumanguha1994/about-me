import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero  from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Footer from './components/Footer.jsx'
import Experience from './components/Experience.jsx'
import ContactUs from './components/ContactUs.jsx'
import ProjectsSection from './components/Projects.jsx'
import BackToTop from './components/BackToTop.jsx'

function App() {
  return (
      <>
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <ProjectsSection />
        <ContactUs />
        <Footer />
        <BackToTop />
      </>
  )
}

export default App
