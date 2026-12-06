import { trustedBy } from '../data/portfolio'
import Reveal from './ui/Reveal'

export default function TrustedBy() {
  return (
    <section
      aria-labelledby="trusted-heading"
      className="border-t border-zinc-200/80 py-14 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p
            id="trusted-heading"
            className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500"
          >
            Dipercaya oleh
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
            Instansi dan organisasi yang menggunakan sistem yang saya bangun.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustedBy.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-indigo-500/40 dark:border-zinc-800 dark:bg-card-dark"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {item.initials}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-zinc-500">
                    {item.sector}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
