import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import About from './components/About'
import BackToTop from './components/BackToTop'
import Contact from './components/Contact'
import CursorGlow from './components/CursorGlow'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import ScrollProgress from './components/ScrollProgress'
import Skills from './components/Skills'
import TechMarquee from './components/TechMarquee'
import { useTheme } from './hooks/useTheme'
import { initSmoothScroll } from './lib/smoothScroll'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <ScrollProgress />
        <CursorGlow />
        <div
          aria-hidden="true"
          className="noise-layer pointer-events-none fixed inset-0 z-[45]"
        />

        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main id="main" className="relative z-10" tabIndex={-1}>
          <Hero />
          <TechMarquee />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}
