import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { projectFilters, projects } from '../data/portfolio'
import { asset } from '../lib/asset'
import ProjectModal from './ProjectModal'
import Reveal from './ui/Reveal'

function ProjectCard({ project, onOpen }) {
  const categories = project.categories ?? [project.category]
  const open = () => onOpen(project)

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          open()
        }
      }}
      aria-label={`Lihat detail proyek ${project.title}`}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-indigo-500/40 hover:shadow-xl dark:border-zinc-800 dark:bg-card-dark"
    >
      <div className="relative h-48 overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        <img
          src={asset(project.image)}
          alt={`Pratinjau antarmuka ${project.title}`}
          width="1600"
          height="1000"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-lg bg-zinc-950/75 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="mb-2 text-lg font-bold text-zinc-900 transition-colors duration-300 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
            {project.title}
          </h3>
          <p className="mb-4 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
            {project.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
          <span className="font-mono text-xs text-zinc-500">{project.year}</span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition-transform duration-300 group-hover:translate-x-1 dark:text-indigo-400">
            Lihat Detail &rarr;
          </span>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((project) =>
            (project.categories ?? [project.category]).includes(filter),
          ),
    [filter],
  )

  return (
    <section id="projects" className="border-t border-zinc-200/80 py-20 dark:border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Portofolio Karya
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
              Beberapa proyek yang saya bangun dari perencanaan basis data hingga antarmuka
              pengguna. Klik kartu untuk melihat detailnya.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter Proyek">
            {projectFilters.map((option) => {
              const isActive = filter === option
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  aria-pressed={isActive}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700'
                  }`}
                >
                  {option === 'All' ? 'Semua' : option}
                </button>
              )
            })}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ProjectCard project={project} onOpen={setSelectedProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
