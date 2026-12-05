import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks, site } from '../data/portfolio'
import { scrollToId, setScrollLocked } from '../lib/smoothScroll'
import SocialLinks from './SocialLinks'

const menuVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.3, staggerChildren: 0.05, delayChildren: 0.08 },
  },
  exit: { opacity: 0, transition: { duration: 0.22 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined

    setScrollLocked(true)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const goTo = (event, href) => {
    event.preventDefault()
    if (open) {
      setOpen(false)
      setScrollLocked(false)
    }
    window.setTimeout(() => scrollToId(href.slice(1)), 25)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-all duration-500 ${
          scrolled || open
            ? 'border-line bg-bg/85 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(event) => goTo(event, '#home')}
            className="group flex shrink-0 items-center gap-3"
            aria-label="Heru Setyiawan — back to top"
          >
            <span className="grid size-8 place-items-center rounded-[10px] bg-accent text-[11px] font-bold tracking-tight text-on-accent transition-transform duration-500 group-hover:-rotate-6">
              {site.initials}
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-semibold tracking-[-0.03em]">
                heru<span className="text-accent-strong">.</span>
              </span>
              <span className="mt-1 hidden font-mono text-[8px] uppercase tracking-[0.18em] text-muted sm:block">
                {site.role}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const id = link.href.slice(1)
              const isActive = active === id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => goTo(event, link.href)}
                  className={`relative py-2 text-[13px] font-medium transition-colors duration-300 ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-ink hover:text-ink"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.25 }}
                >
                  {theme === 'dark' ? (
                    <Sun className="size-4" aria-hidden="true" />
                  ) : (
                    <Moon className="size-4" aria-hidden="true" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              onClick={(event) => goTo(event, '#contact')}
              className="group hidden h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[12px] font-semibold text-bg transition-all duration-300 hover:bg-accent hover:text-on-accent md:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-9 place-items-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-ink lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 lg:hidden"
            variants={menuVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 h-full w-full cursor-default bg-bg"
              onClick={() => setOpen(false)}
              tabIndex={-1}
            />
            <div className="relative flex h-full flex-col justify-between overflow-y-auto px-5 pb-10 pt-24 sm:px-8">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navLinks.map((link, index) => {
                  const id = link.href.slice(1)
                  const isActive = active === id
                  return (
                    <motion.a
                      key={link.href}
                      variants={itemVariants}
                      href={link.href}
                      onClick={(event) => goTo(event, link.href)}
                      className="group flex items-baseline gap-4 border-b border-line py-4"
                    >
                      <span className="font-mono text-[10px] tracking-[0.16em] text-accent-strong">
                        0{index + 1}
                      </span>
                      <span
                        className={`font-display text-[2.4rem] font-semibold leading-none tracking-[-0.04em] transition-colors sm:text-5xl ${
                          isActive ? 'text-accent-strong' : 'text-ink'
                        }`}
                      >
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className={`ml-auto size-5 self-center transition-all duration-300 ${
                          isActive ? 'text-accent-strong' : 'text-muted'
                        }`}
                        aria-hidden="true"
                      />
                    </motion.a>
                  )
                })}
              </nav>

              <motion.div variants={itemVariants} className="mt-10 flex flex-col gap-5">
                <a
                  href={`mailto:${site.email}`}
                  className="link-line w-fit font-display text-lg font-medium tracking-tight"
                >
                  {site.email}
                </a>
                <p className="max-w-sm text-sm leading-relaxed text-muted">
                  Based in {site.location}. Currently building at {site.company}.
                </p>
                <SocialLinks />
                <a
                  href="#contact"
                  onClick={(event) => goTo(event, '#contact')}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent"
                >
                  Start a project
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
