import { ArrowRight, Atom, Layers } from 'lucide-react'
import { techStack } from '../data/portfolio'
import Reveal from './ui/Reveal'

const accents = {
  red: {
    icon: 'border-red-500/20 bg-red-500/10 text-red-500',
    badge: 'border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400',
    hover: 'hover:border-red-500/40 hover:shadow-red-500/5',
    glow: 'bg-red-500/10',
  },
  amber: {
    icon: 'border-amber-500/20 bg-amber-500/10 text-amber-500',
    badge: 'border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400',
    hover: 'hover:border-amber-500/40 hover:shadow-amber-500/5',
    glow: 'bg-amber-500/10',
  },
  sky: {
    icon: 'border-sky-500/20 bg-sky-500/10 text-sky-500',
    badge: 'border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400',
    hover: 'hover:border-sky-500/40 hover:shadow-sky-500/5',
    glow: 'bg-sky-500/10',
  },
  emerald: {
    icon: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-500',
    badge: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    hover: 'hover:border-emerald-500/40 hover:shadow-emerald-500/5',
    glow: 'bg-emerald-500/10',
  },
  cyan: {
    icon: 'border-cyan-500/20 bg-cyan-500/10 text-cyan-500',
    badge: 'border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
    hover: 'hover:border-cyan-500/40 hover:shadow-cyan-500/5',
    glow: 'bg-cyan-500/10',
  },
}

function TechIcon({ type }) {
  if (type === 'layers') return <Layers className="h-5 w-5" aria-hidden="true" />
  if (type === 'js') return <span className="font-mono text-sm font-bold">JS</span>
  if (type === 'server') return <ArrowRight className="h-5 w-5" aria-hidden="true" />
  if (type === 'atom') return <Atom className="h-5 w-5" aria-hidden="true" />
  return null
}

function CoreCard({ item }) {
  const accent = accents[item.accent]
  const featured = Boolean(item.featured)

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/80 p-6 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800/90 dark:bg-card-dark/80 ${accent.hover} ${
        featured ? 'sm:col-span-2' : ''
      }`}
    >
      <div
        className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-2xl ${accent.glow}`}
      />

      <div className="mb-5 flex items-center justify-between">
        {item.icon === 'markup' ? (
          <div className="flex items-center gap-1.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 font-mono text-xs font-bold text-orange-500">
              H5
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 font-mono text-xs font-bold text-sky-500">
              C3
            </span>
          </div>
        ) : (
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accent.icon}`}
          >
            <TechIcon type={item.icon} />
          </div>
        )}

        <span
          className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${accent.badge}`}
        >
          {item.badge}
        </span>
      </div>

      <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{item.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {item.description}
      </p>

      {item.tags ? (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function GrowingCard({ item }) {
  const accent = accents[item.accent]

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/80 p-6 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800/90 dark:bg-card-dark/80 ${accent.hover}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accent.icon}`}
          >
            <TechIcon type={item.icon} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{item.name}</h3>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{item.subtitle}</p>
          </div>
        </div>

        <span
          className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${accent.badge}`}
        >
          {item.badge}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {item.description}
      </p>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="stack" className="border-t border-zinc-200/80 py-20 dark:border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Keahlian Teknis &amp; Arsitektur
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              Tech Stack
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              Kombinasi teknologi inti yang teruji di produksi dan ekosistem JavaScript modern
              untuk membangun sistem web yang cepat, aman, dan skalabel.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 font-mono text-xs text-zinc-600 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Production-Ready Mindset
          </div>
        </Reveal>

        <div className="mb-10">
          <Reveal className="mb-4 flex items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              01 / Core Stack
            </span>
            <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {techStack.core.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06} className={item.featured ? 'sm:col-span-2' : ''}>
                <CoreCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal className="mb-4 flex items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              02 / Modern &amp; Growing Stack
            </span>
            <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2">
            {techStack.growing.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.08}>
                <GrowingCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
