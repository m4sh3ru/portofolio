import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import TrustedBy from './components/TrustedBy'
import { useTheme } from './hooks/useTheme'
import { initSmoothScroll } from './lib/smoothScroll'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-zinc-50 text-zinc-900 antialiased selection:bg-indigo-500/20 selection:text-indigo-500 dark:bg-zinc-950 dark:text-zinc-100">
        <a
          href="#main"
          className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Lewati ke konten
        </a>

        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main id="main" tabIndex={-1}>
          <Hero />
          <TrustedBy />
          <Experience />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
