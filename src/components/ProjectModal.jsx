import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { Check, Code2, ExternalLink, TrendingUp, X } from 'lucide-react'
import { asset } from '../lib/asset'
import { setScrollLocked } from '../lib/smoothScroll'

export default function ProjectModal({ project, onClose }) {
  const categories = project.categories ?? [project.category]
  const { live, source } = project.links ?? {}
  const showSource = Boolean(source && source !== live)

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
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.button
        type="button"
        aria-label="Tutup detail proyek"
        onClick={onClose}
        tabIndex={-1}
        className="absolute inset-0 h-full w-full cursor-default bg-zinc-950/70 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
        data-lenis-prevent
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Tutup detail proyek"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950/70 text-white backdrop-blur-md transition-colors hover:bg-zinc-900"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="h-56 w-full overflow-hidden bg-zinc-100 sm:h-64 dark:bg-zinc-950">
          <img
            src={asset(project.image)}
            alt={`Pratinjau antarmuka ${project.title}`}
            className="h-full w-full object-cover"
            width="1600"
            height="1000"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-2 flex flex-wrap items-center gap-3">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-lg bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400"
              >
                {category}
              </span>
            ))}
            <span className="font-mono text-xs text-zinc-500">{project.year}</span>
            <span className="font-mono text-xs text-zinc-500">• {project.role}</span>
          </div>

          <h3
            id="project-modal-title"
            className="text-2xl font-bold text-zinc-900 dark:text-white"
          >
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.description}
          </p>

          {project.metrics?.length ? (
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Dampak
              </h4>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {project.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="flex items-start gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm leading-relaxed text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    <TrendingUp
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                      aria-hidden="true"
                    />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {project.highlights?.length ? (
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Sorotan
              </h4>
              <ul className="mt-2 space-y-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-6">
            <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Teknologi
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {live || showSource ? (
            <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <div className="flex flex-wrap gap-3">
                {live ? (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-indigo-500"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Kunjungi Situs
                  </a>
                ) : null}
                {showSource ? (
                  <a
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    Lihat Source
                  </a>
                ) : null}
              </div>
              {live?.includes('.go.id') ? (
                <p className="mt-3 text-xs leading-relaxed text-zinc-500">
                  Situs instansi pemerintah — akses dapat dibatasi pada jaringan tertentu.
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
