import { career } from '../data/portfolio'
import Reveal from './ui/Reveal'

export default function Experience() {
  return (
    <section id="career" className="border-t border-zinc-200/80 py-20 dark:border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Perjalanan Karier
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Pengalaman Kerja
          </h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Rekam jejak profesional dalam pengembangan sistem informasi, aplikasi bisnis, dan
            solusi web terintegrasi.
          </p>
        </Reveal>

        <div className="relative space-y-8 border-l-2 border-zinc-200 pl-6 sm:pl-8 dark:border-zinc-800">
          {career.map((job, index) => (
            <Reveal key={`${job.period}-${job.title}`} delay={index * 0.08} className="relative">
              <span
                className={`absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-white sm:-left-[41px] dark:bg-zinc-950 ${
                  job.current
                    ? 'border-indigo-600'
                    : 'border-zinc-400 dark:border-zinc-600'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    job.current ? 'bg-indigo-600' : 'bg-zinc-400 dark:bg-zinc-600'
                  }`}
                />
              </span>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-indigo-500/40 dark:border-zinc-800 dark:bg-card-dark">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{job.title}</h3>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-medium ${
                      job.current
                        ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                        : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                    }`}
                  >
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  {job.company}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {job.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
