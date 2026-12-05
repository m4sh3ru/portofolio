import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { navLinks, site } from '../data/portfolio'
import { scrollToId } from '../lib/smoothScroll'
import SocialLinks from './SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-page pt-12 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault()
                scrollToId('home')
              }}
              className="group flex w-fit items-center gap-3"
            >
              <span className="grid size-9 place-items-center rounded-[10px] bg-accent text-[12px] font-bold tracking-tight text-on-accent transition-transform duration-500 group-hover:-rotate-6">
                {site.initials}
              </span>
              <span className="font-display text-lg font-semibold tracking-[-0.03em]">
                heru<span className="text-accent-strong">.</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm font-display text-[clamp(1.3rem,2.4vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.03em]">
              Available for freelance &amp; full-time — let&apos;s build something people remember.
            </p>

            <a
              href={`mailto:${site.email}`}
              className="link-line mt-4 inline-flex items-center gap-1.5 text-sm font-medium"
            >
              {site.email}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6 lg:justify-items-end">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">Navigate</p>
              <nav className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5" aria-label="Footer navigation">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault()
                      scrollToId(link.href.slice(1))
                    }}
                    className="w-fit text-[12px] text-muted transition-colors duration-300 hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">Elsewhere</p>
              <SocialLinks className="mt-4" itemClassName="size-9" iconClassName="size-3.5" />
              <p className="mt-4 font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                {site.location} · {site.timezone}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 select-none overflow-hidden" aria-hidden="true">
          <p className="whitespace-nowrap font-display text-[clamp(2.4rem,10.5vw,8.5rem)] font-bold leading-[0.78] tracking-[-0.07em] text-ink/[0.07]">
            HERU SETYIAWAN<span className="text-accent">.</span>
          </p>
        </div>
      </div>

      <div className="mt-10 border-t border-line">
        <div className="container-page flex flex-col gap-3 py-5 text-[10px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em]">
              Built with React · Tailwind CSS · Motion
            </p>
            <button
              type="button"
              onClick={() => scrollToId('home')}
              className="group inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] transition-colors hover:text-ink"
            >
              Top
              <ArrowUp
                className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
