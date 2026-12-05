import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { projectFilters, projects } from '../data/portfolio'
import { asset } from '../lib/asset'
import { scrollToId } from '../lib/smoothScroll'
import ProjectModal from './ProjectModal'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

function ProjectCard({ project, index, onOpen }) {
  return (
    <article className={`group h-full ${index % 2 === 1 ? 'md:mt-14' : ''}`}>
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="flex h-full w-full flex-col text-left"
        aria-label={`Open case study: ${project.title}`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.6rem] border border-line bg-surface-2">
          <img
            src={asset(project.image)}
            alt={`${project.title} — ${project.category} interface preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/5" />

          <span className="absolute left-4 top-4 rounded-full border border-line/60 bg-bg/90 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-ink backdrop-blur-md">
            {project.category}
          </span>
          <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
            {project.year}
          </span>

          <span className="absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-bg/95 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-ink opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View case study
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </span>
        </div>

        <div className="mt-5 flex flex-1 items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
              Case 0{index + 1} — {project.role}
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent-strong">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted">
              {project.description}
            </p>
          </div>
          <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>

        <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/80">
          {project.tech.join(' · ')}
        </p>
      </button>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  return (
    <section id="work" className="section-pad relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-1/4 size-[26rem] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_70%)]"
      />

      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Selected work"
            title={
              <>
                Built to solve,{' '}
                <span className="text-accent-strong">not just to ship.</span>
              </>
            }
            description="A selection of products and platforms I've worked on. Some case studies are still being written — the details below are placeholders ready for the real stories."
          />

          <Reveal delay={0.1} className="shrink-0">
            <p className="mb-3 font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
              Filter by type
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {projectFilters.map((filterOption) => {
                const isActive = filter === filterOption
                return (
                  <button
                    key={filterOption}
                    type="button"
                    onClick={() => setFilter(filterOption)}
                    aria-pressed={isActive}
                    className={`relative pb-1 font-mono text-[10px] uppercase tracking-[0.13em] transition-colors duration-300 ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {filterOption}
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-line"
                        className="absolute inset-x-0 bottom-0 h-px bg-accent"
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
          <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
            {String(filteredProjects.length).padStart(2, '0')}{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
            {filter !== 'All' ? ` · ${filter}` : ' · selected archive'}
          </p>
          <span className="hidden items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70 sm:flex">
            Click a card for details
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </span>
        </div>

        <motion.div layout className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <ProjectCard project={project} index={index} onOpen={setSelectedProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.06}>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault()
              scrollToId('contact')
            }}
            className="group mt-14 flex flex-col justify-between gap-6 rounded-[1.75rem] border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/50 sm:flex-row sm:items-center sm:p-8"
          >
            <div className="flex items-center gap-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                <Plus className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold tracking-[-0.03em]">
                  Your project could be next.
                </p>
                <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-muted">
                  This slot is reserved for the next case study. Let&apos;s make it worth showing.
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-accent-strong">
              Start a project
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </Reveal>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
