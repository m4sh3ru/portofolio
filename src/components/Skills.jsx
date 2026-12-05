import { LayoutGrid, Server, Sparkles, Workflow } from 'lucide-react'
import { skillGroups } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const icons = {
  server: Server,
  layout: LayoutGrid,
  workflow: Workflow,
}

function LevelMeter({ level }) {
  const filled = Math.min(5, Math.max(1, Math.round(level / 20)))
  return (
    <span className="flex items-center gap-1" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((segment) => (
        <span
          key={segment}
          className={`h-1.5 w-3 rounded-full ${
            segment <= filled ? 'bg-accent' : 'bg-line'
          }`}
        />
      ))}
    </span>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-pad relative overflow-hidden border-b border-line bg-bg-soft/50"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Capabilities"
            title={
              <>
                The toolkit behind{' '}
                <span className="text-accent-strong">the work.</span>
              </>
            }
            className="lg:col-span-7"
          />
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-md text-pretty text-sm leading-relaxed text-muted lg:ml-auto">
              A practical stack built through ten years of real projects — strongest in Laravel and
              front-end fundamentals, with ReactJS and ExpressJS as my current growth areas.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3 lg:mt-16">
          {skillGroups.map((group, groupIndex) => {
            const Icon = icons[group.icon] ?? Server
            return (
              <Reveal key={group.id} delay={groupIndex * 0.07}>
                <div className="border-t-2 border-ink pt-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent-strong">
                      {group.index}
                    </span>
                    <Icon className="size-4 text-muted" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-[1.65rem] font-semibold tracking-[-0.04em]">
                    {group.label}
                  </h3>
                  <p className="mt-2 min-h-10 text-xs leading-relaxed text-muted">
                    {group.summary}
                  </p>

                  <ul className="mt-6">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-3 border-b border-line py-3.5 last:border-0"
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-medium leading-snug">{skill.name}</p>
                          <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted sm:hidden">
                            {skill.note}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <LevelMeter level={skill.level} />
                          <span className="hidden w-[5.6rem] text-right font-mono text-[8px] uppercase tracking-[0.12em] text-muted sm:block">
                            {skill.note}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-14 flex flex-col justify-between gap-5 rounded-[1.5rem] border border-line bg-surface p-6 sm:flex-row sm:items-center lg:mt-16">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-strong">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent-strong">
                  Currently levelling up
                </p>
                <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted">
                  &ldquo;Early&rdquo; doesn&apos;t mean unsure — it means actively learning. ReactJS
                  and ExpressJS are where most of my curiosity goes right now.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              {['ReactJS', 'ExpressJS'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
