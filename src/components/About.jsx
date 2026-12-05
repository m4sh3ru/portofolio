import { Asterisk, Building2, CalendarDays, Globe2, MapPin } from 'lucide-react'
import { site } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const facts = [
  { icon: MapPin, label: 'Based in', value: `${site.location} · ${site.timezone}` },
  { icon: Building2, label: 'Currently at', value: site.company },
  { icon: CalendarDays, label: 'In the field since', value: `${site.startYear} — present` },
  { icon: Globe2, label: 'Working style', value: 'On-site, hybrid, or remote' },
]

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden border-b border-line">
      <div className="container-page">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Ten years of building the web,{' '}
              <span className="text-accent-strong">one release at a time.</span>
            </>
          }
        />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="max-w-2xl font-display text-[clamp(1.35rem,2.5vw,1.95rem)] font-medium leading-[1.35] tracking-[-0.025em]">
                I&apos;m Heru — a fullstack developer based in Indonesia. Since {site.startYear}{' '}
                I&apos;ve been building business applications at {site.company}: database schemas,
                Laravel APIs, and interfaces that people rely on every day.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-[15px]">
                I like the unglamorous parts of the job — clear data models, predictable
                deployments, and code a teammate can pick up without a manual. I also care about
                the last ten percent: typography, motion, and the feeling of a product that simply
                works.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10 flex items-end justify-between gap-6 border-t border-line pt-6">
                <div>
                  <p className="font-display text-2xl font-semibold tracking-[-0.04em]">
                    Heru Setyiawan<span className="text-accent">.</span>
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    {site.role} · {site.company}
                  </p>
                </div>
                <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:block">
                  {site.location}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-surface">
              {facts.map((fact, index) => {
                const Icon = fact.icon
                return (
                  <div
                    key={fact.label}
                    className={`flex items-start gap-4 p-5 sm:p-6 ${
                      index !== facts.length - 1 ? 'border-b border-line' : ''
                    }`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-strong">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                        {fact.label}
                      </p>
                      <p className="mt-1.5 text-[13px] font-medium leading-snug">{fact.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.06}>
          <div className="relative mt-12 overflow-hidden rounded-[2rem] bg-accent px-6 py-10 text-on-accent sm:px-10 sm:py-12 lg:mt-16 lg:px-14">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-24 size-72 rounded-full border border-on-accent/15"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-10 size-44 rounded-full border border-on-accent/15"
            />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-9">
                <Asterisk className="size-7 opacity-60" aria-hidden="true" />
                <p className="mt-5 max-w-3xl font-display text-[clamp(1.55rem,3.6vw,2.7rem)] font-medium leading-[1.12] tracking-[-0.04em]">
                  &ldquo;Good software is equal parts craft, empathy, and iteration.&rdquo;
                </p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] opacity-60">
                  Working philosophy
                </p>
                <p className="mt-2 font-display text-lg font-semibold tracking-tight">
                  Heru<span className="opacity-50">.</span>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
