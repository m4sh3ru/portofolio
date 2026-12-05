import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react'
import { asset } from '../lib/asset'
import { setScrollLocked } from '../lib/smoothScroll'

function LinkOrSoon({ href, children, icon: Icon, primary = false }) {
  const disabled = !href || href === '#'

  if (disabled) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[11px] font-medium text-muted/60">
        {children}
        <span className="rounded-full bg-line px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em]">
          soon
        </span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-semibold transition-colors duration-300 ${
        primary
          ? 'bg-ink text-bg hover:bg-accent hover:text-on-accent'
          : 'border border-line text-ink hover:border-ink'
      }`}
    >
      {children}
      <Icon className="size-3.5" aria-hidden="true" />
    </a>
  )
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    setScrollLocked(true)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.button
        type="button"
        aria-label="Close case study"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/65 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        tabIndex={-1}
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 32, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.985 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-h-[93dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[2rem] border border-line bg-bg shadow-[0_50px_120px_-40px_rgba(0,0,0,0.7)] sm:max-h-[88dvh] sm:rounded-[2rem]"
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close case study"
          className="absolute right-3 top-3 z-30 grid size-10 place-items-center rounded-full border border-line bg-bg/85 text-ink backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:border-accent hover:bg-accent hover:text-on-accent sm:right-4 sm:top-4"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div className="overflow-y-auto overscroll-contain" data-lenis-prevent>
          <div className="grid md:grid-cols-[1fr_1.05fr]">
            <div className="relative flex min-h-[240px] flex-col justify-between gap-6 overflow-hidden border-b border-line bg-bg-soft p-5 sm:min-h-[300px] sm:p-7 md:min-h-full md:border-b-0 md:border-r">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]"
              />
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 size-64 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_70%)]"
              />

              <p className="relative mb-4 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                Interface preview
              </p>
              <img
                src={asset(project.image)}
                alt={`${project.title} — ${project.category} interface preview`}
                className="relative w-full rounded-xl border border-line shadow-[0_30px_60px_-34px_var(--shadow-color)]"
              />
              <div className="relative mt-4 flex items-center justify-between gap-3">
                <span className="rounded-full border border-line bg-bg/60 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                  {project.year} · {project.tech.length} tools
                </span>
              </div>
            </div>

            <div className="p-6 pt-8 sm:p-8 md:p-9">
              <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent-strong">
                Selected work · {project.year}
              </p>
              <h3
                id="project-modal-title"
                className="mt-3 text-balance font-display text-[clamp(1.9rem,4vw,2.6rem)] font-semibold leading-[0.98] tracking-[-0.05em]"
              >
                {project.title}
              </h3>
              <p className="mt-4 text-[13px] leading-relaxed text-muted sm:text-sm">
                {project.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-line bg-surface/60 p-3.5">
                  <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-muted">Role</p>
                  <p className="mt-1.5 text-xs font-medium">{project.role}</p>
                </div>
                <div className="rounded-xl border border-line bg-surface/60 p-3.5">
                  <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-muted">Year</p>
                  <p className="mt-1.5 text-xs font-medium">{project.year}</p>
                </div>
              </div>

              <div className="mt-7">
                <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                  The build
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">{project.overview}</p>
              </div>

              <ul className="mt-5 space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-[13px] text-ink/85">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-accent/10 text-accent-strong">
                      <Check className="size-2.5" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                {project.tech.join(' / ')}
              </p>

              <div className="mt-7 rounded-xl border border-dashed border-line p-4">
                <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-muted">
                  Work in progress
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-muted/80">
                  This case study is a placeholder. Replace the content and artwork in{' '}
                  <code className="rounded bg-line/60 px-1 py-0.5 font-mono text-[10px] text-ink/80">
                    src/data/portfolio.js
                  </code>
                  .
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <LinkOrSoon href={project.links?.live} icon={ExternalLink} primary>
                  Live demo
                </LinkOrSoon>
                <LinkOrSoon href={project.links?.source} icon={ArrowUpRight}>
                  Source
                </LinkOrSoon>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
