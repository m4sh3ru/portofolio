import { site } from '../data/portfolio'
import { asset } from '../lib/asset'
import { scrollToId } from '../lib/smoothScroll'
import Reveal from './ui/Reveal'

export default function Hero() {
  const [introBefore, introAfter] = site.heroIntro.split(site.company)

  return (
    <section id="hero" className="bg-grid-pattern relative pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
                </span>
                {site.availability}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
                {site.name}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-3 text-xl font-semibold text-indigo-600 sm:text-2xl dark:text-indigo-400">
                {site.role}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
                {introAfter !== undefined ? (
                  <>
                    {introBefore}
                    <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                      {site.company}
                    </span>
                    {introAfter}
                  </>
                ) : (
                  site.heroIntro
                )}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToId('projects')
                  }}
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-indigo-500"
                >
                  Lihat Proyek
                </a>
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToId('contact')
                  }}
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                >
                  Hubungi Saya
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-64 sm:w-80">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-500/30 via-violet-500/20 to-sky-500/30 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-2 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
                <img
                  src={asset('profil.jpg')}
                  alt={`Foto profil ${site.fullName}`}
                  className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_28%]"
                  width="700"
                  height="875"
                  fetchPriority="high"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
