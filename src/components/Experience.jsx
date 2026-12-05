import { ArrowDownRight, Plus } from 'lucide-react'
import { experience, site } from '../data/portfolio'
import { scrollToId } from '../lib/smoothScroll'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Experience() {
  const years = new Date().getFullYear() - site.startYear

  return (
    <section id="experience" className="section-pad relative overflow-hidden border-b border-line">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="03"
              eyebrow="Experience"
              title={
                <>
                  A decade in{' '}
                  <span className="text-accent-strong">one place.</span>
                </>
              }
              description="I joined PT. Tri Cipta International in 2016 and never stopped learning. Different products, bigger responsibilities, same obsession with doing the work properly."
            />

            <Reveal delay={0.12}>
              <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-line bg-surface">
                <div className="flex items-center gap-4 border-b border-line p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent font-display text-[13px] font-bold tracking-tight text-on-accent">
                    TCI
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-[15px] font-semibold tracking-tight">
                      {experience.company}
                    </p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                      {experience.period}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 divide-x divide-line">
                  <div className="p-5">
                    <p className="font-display text-[1.65rem] font-semibold leading-none tracking-[-0.04em]">
                      {years}
                      <span className="text-accent-strong">+</span>
                    </p>
                    <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.13em] text-muted">
                      years in the field
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="font-display text-[1.35rem] font-semibold leading-none tracking-[-0.04em]">
                      Full-time
                    </p>
                    <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.13em] text-muted">
                      commitment
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 border-t border-line px-5 py-4">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-muted">
                    Still building, still learning
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <a
                href="#work"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToId('work')
                }}
                className="link-line group mt-6 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
              >
                See what I&apos;ve built
                <ArrowDownRight
                  className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ol>
            {experience.roles.map((role, index) => (
              <li key={`${role.period}-${role.title}`}>
                <Reveal delay={index * 0.05} y={22}>
                  <article className="group border-t border-line py-8 first:pt-0 lg:grid lg:grid-cols-[7.5rem_1fr] lg:gap-8">
                    <div className="flex items-baseline justify-between gap-3 lg:block">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-strong">
                        {role.period}
                      </p>
                      <p className="font-display text-4xl font-semibold leading-none tracking-[-0.05em] text-line lg:mt-3">
                        0{index + 1}
                      </p>
                    </div>

                    <div className="mt-4 lg:mt-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-[clamp(1.4rem,2.4vw,1.85rem)] font-semibold tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent-strong">
                          {role.title}
                        </h3>
                        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                          {role.type}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted">
                        {experience.company} · {experience.location}
                      </p>

                      <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-muted">
                        {role.description}
                      </p>

                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {role.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink/80"
                          >
                            <Plus
                              className="mt-0.5 size-3.5 shrink-0 text-accent-strong"
                              aria-hidden="true"
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                        {role.tech.join(' / ')}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.08}>
            <p className="border-t border-line pt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              The story continues — currently writing the next chapter.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
