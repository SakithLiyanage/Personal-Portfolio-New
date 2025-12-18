import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Services from '../components/Services'
import Contact from '../components/Contact'

const HomePage = ({ setShowCanvas }) => {
  useEffect(() => {
    setShowCanvas(true)
    return () => setShowCanvas(false)
  }, [setShowCanvas])

  return (
    <main className="relative z-10">
      {/* Scroll Progress Bar */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
      
      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-sm text-gray-500 border-t border-white/5">
        <p>© 2024 Sakith Liyanage. Built with React, Three.js & ❤️</p>
      </footer>
    </main>
  )
}

export default HomePage
