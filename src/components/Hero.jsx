import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { site, stats } from '../data/portfolio'
import { asset } from '../lib/asset'
import { scrollToId } from '../lib/smoothScroll'
import SocialLinks from './SocialLinks'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
}

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return undefined

    if (reduce) {
      setDisplay(value)
      return undefined
    }

    let frame = 0
    const start = performance.now()
    const duration = 1500

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value, reduce])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

export default function Hero() {
  const years = new Date().getFullYear() - site.startYear

  return (
    <section id="home" className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_25%,black,transparent)]" />
        <div className="absolute -right-40 -top-52 size-[42rem] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_66%)] blur-2xl" />
        <div className="absolute -left-32 top-1/2 size-[24rem] rounded-full bg-[radial-gradient(circle,rgba(43,54,245,0.06),transparent_70%)]" />
      </div>

      <div className="container-page relative z-10 pb-0 pt-[104px] sm:pt-[124px] lg:pt-[142px]">
        <div className="hidden items-center justify-between border-b border-line pb-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted sm:flex">
          <span>Portfolio — 2026</span>
          <span className="hidden md:block">{site.role}</span>
          <span>
            {site.location} · {site.timezone}
          </span>
        </div>

        <div className="grid pt-9 lg:grid-cols-12 lg:gap-x-8 lg:pt-12">
          <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-7">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-3 pr-4 backdrop-blur-md">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  {site.availability}
                </span>
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-5 font-display text-[clamp(3.6rem,10vw,7.8rem)] font-semibold leading-[0.85] tracking-[-0.065em]"
            >
              Heru
              <span className="block">
                Setyiawan<span className="text-accent">.</span>
              </span>
            </motion.h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto mt-9 w-full max-w-[23rem] sm:max-w-[26rem] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:ml-auto lg:mr-0"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-accent/35 bg-accent/10"
            />

            <div className="group relative overflow-hidden rounded-[2rem] border border-line bg-surface-2">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={asset('heru-portrait.jpg')}
                  alt="Portrait of Heru Setyiawan, fullstack web developer"
                  className="h-full w-full object-cover object-[50%_28%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.035]"
                  width="1200"
                  height="1500"
                  fetchPriority="high"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/10" />

                <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                  {years}+ years · ID
                </span>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div className="text-white">
                    <p className="font-display text-[17px] font-semibold leading-tight tracking-tight">
                      {site.fullName}
                    </p>
                    <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-white/65">
                      {site.role}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    onClick={(event) => {
                      event.preventDefault()
                      scrollToId('contact')
                    }}
                    aria-label="Contact Heru"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#151412] transition-all duration-300 hover:bg-accent hover:text-on-accent"
                  >
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-7 hidden size-28 place-items-center rounded-full border border-line bg-bg shadow-[0_24px_50px_-30px_var(--shadow-color)] sm:grid">
              <svg
                aria-hidden="true"
                viewBox="0 0 112 112"
                className="absolute inset-0 size-full animate-[spin_26s_linear_infinite] text-muted motion-reduce:animate-none"
              >
                <defs>
                  <path
                    id="hero-badge-path"
                    d="M56,56 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0"
                  />
                </defs>
                <text className="fill-current font-mono text-[8px] uppercase tracking-[0.22em]">
                  <textPath href="#hero-badge-path" startOffset="0">
                    Open for work · 2026 ·
                  </textPath>
                </text>
              </svg>
              <a
                href="#work"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToId('work')
                }}
                aria-label="View selected work"
                className="grid size-11 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300 hover:scale-105"
              >
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-10 lg:col-span-7 lg:mt-8"
          >
            <motion.p
              variants={item}
              className="max-w-lg font-display text-[clamp(1.25rem,2.2vw,1.7rem)] font-medium leading-[1.25] tracking-[-0.03em]"
            >
              Fullstack developer at {site.company} — turning complex requirements into{' '}
              <span className="text-accent-strong">fast, reliable</span> web products.
            </motion.p>

            <motion.p
              variants={item}
              className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted"
            >
              A decade of hands-on work across Laravel, JavaScript, ReactJS, and ExpressJS. I care
              about the details that make software dependable — and the small touches that make it
              feel human.
            </motion.p>

            <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToId('work')
                }}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink pl-5 pr-2 text-sm font-semibold text-bg transition-colors duration-300 hover:bg-accent hover:text-on-accent"
              >
                View selected work
                <span className="grid size-8 place-items-center rounded-full bg-bg/10 transition-transform duration-300 group-hover:translate-y-0.5">
                  <ArrowDownRight className="size-4" aria-hidden="true" />
                </span>
              </a>
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToId('contact')
                }}
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 text-sm font-medium text-ink transition-colors duration-300 hover:border-ink"
              >
                Start a conversation
                <ArrowUpRight
                  className="size-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-4">
              <SocialLinks itemClassName="size-9" iconClassName="size-3.5" />
              <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                <MapPin className="size-3" aria-hidden="true" />
                {site.location} · open to remote
              </span>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-3 divide-x divide-line border-t border-line sm:mt-16">
          {stats.map((stat) => (
            <div key={stat.label} className="px-1 py-5 first:pl-0 sm:px-6 sm:py-7">
              <p className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-none tracking-[-0.05em]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.13em] text-muted sm:text-[9px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
