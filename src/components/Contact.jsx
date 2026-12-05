import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { site } from '../data/portfolio'
import SocialLinks from './SocialLinks'
import Reveal from './ui/Reveal'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [copied, setCopied] = useState(false)
  const copyTimeout = useRef(0)

  useEffect(() => () => window.clearTimeout(copyTimeout.current), [])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = site.email
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      textarea.remove()
    }

    setCopied(true)
    window.clearTimeout(copyTimeout.current)
    copyTimeout.current = window.setTimeout(() => setCopied(false), 2200)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Please tell me your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'A little more detail would help (at least 10 characters).'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    const subject = encodeURIComponent(`Project inquiry from ${form.name.trim()}`)
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    )

    setStatus('ready')
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const inputClass = (field) =>
    `w-full rounded-xl border bg-surface px-3.5 py-3 text-sm text-ink placeholder:text-muted/50 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent/20 ${
      errors[field] ? 'border-red-500/60 focus:border-red-500/70' : 'border-line focus:border-accent'
    }`

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-accent p-6 text-on-accent sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.13)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.13)_1px,transparent_1px)] bg-[size:72px_72px] opacity-60 [mask-image:radial-gradient(ellipse_80%_80%_at_70%_0%,black,transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 size-96 rounded-full border border-on-accent/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 size-56 rounded-full border border-on-accent/15"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
              <div>
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
                  <span>05</span>
                  <span className="h-px w-8 bg-on-accent/50" aria-hidden="true" />
                  <span>Contact</span>
                </div>

                <h2 className="mt-5 text-balance font-display text-[clamp(2.5rem,5.6vw,4.3rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
                  Have an idea?
                  <br />
                  Let&apos;s make it real.
                </h2>

                <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed opacity-75 sm:text-[15px]">
                  I&apos;m open to freelance projects, fullstack roles, and conversations about
                  building better web products. Tell me what you&apos;re working on — I&apos;ll
                  reply within one or two business days.
                </p>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="group flex w-full max-w-md flex-wrap items-center justify-between gap-3 rounded-2xl border border-on-accent/25 bg-on-accent/5 p-3.5 text-left transition-colors duration-300 hover:bg-on-accent/10 sm:flex-nowrap"
                    aria-label={`Copy email address ${site.email}`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-on-accent/10">
                        <Mail className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[8px] uppercase tracking-[0.16em] opacity-60">
                          Email me at
                        </span>
                        <span className="mt-0.5 block truncate text-[13px] font-medium">
                          {site.email}
                        </span>
                      </span>
                    </span>
                    <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-on-accent/10 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] transition-colors group-hover:bg-on-accent group-hover:text-accent">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={copied ? 'copied' : 'copy'}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          {copied ? (
                            <>
                              <Check className="size-3" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="size-3" aria-hidden="true" />
                              Copy
                            </>
                          )}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </button>
                  <span className="sr-only" role="status" aria-live="polite">
                    {copied ? 'Email address copied to clipboard' : ''}
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <SocialLinks
                    invert
                    itemClassName="size-10"
                    iconClassName="size-3.5"
                  />
                  <span className="hidden h-4 w-px bg-on-accent/20 sm:block" aria-hidden="true" />
                  <p className="font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] opacity-60">
                    Based in {site.location}
                    <br className="sm:hidden" /> · open to remote
                  </p>
                </div>
              </div>

              <div className="rounded-[1.5rem] bg-bg p-5 text-ink shadow-[0_30px_70px_-40px_rgba(0,0,0,0.45)] sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    Project brief
                  </p>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                      accepting work
                    </span>
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-muted"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={updateField('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={inputClass('name')}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-[10px] text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-muted"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={updateField('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={inputClass('email')}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-[10px] text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-muted"
                    >
                      Project details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="A little context, timelines, and what success looks like…"
                      value={form.message}
                      onChange={updateField('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`${inputClass('message')} resize-none`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-[10px] text-red-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-on-accent transition-all duration-300 hover:gap-3 hover:bg-accent-strong"
                  >
                    Send message
                    <Send
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <div role="status" aria-live="polite">
                    {status === 'ready' && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 flex items-start gap-2 rounded-lg border border-accent/20 bg-accent/10 p-2.5 text-[10px] leading-relaxed text-accent-strong"
                      >
                        <Check className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
                        Your email app should open with the message ready to send.
                      </motion.p>
                    )}
                  </div>

                  <p className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.13em] text-muted/60">
                    Opens your email app · no data is stored
                  </p>
                </form>
              </div>
            </div>

            <div className="relative mt-10 flex flex-col gap-3 border-t border-on-accent/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] opacity-60">
                Prefer email? The address is one click away.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.15em]"
              >
                {site.email}
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
