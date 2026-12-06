import { useEffect, useRef, useState } from 'react'
import { site } from '../data/portfolio'
import Reveal from './ui/Reveal'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [toast, setToast] = useState(false)
  const toastTimeout = useRef(0)

  useEffect(() => () => window.clearTimeout(toastTimeout.current), [])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent(`Pesan dari ${form.name.trim()}`)
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    )

    setForm(initialForm)
    setToast(true)
    window.clearTimeout(toastTimeout.current)
    toastTimeout.current = window.setTimeout(() => setToast(false), 3600)

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const inputClass =
    'w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-indigo-500 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-indigo-500'

  return (
    <section id="contact" className="border-t border-zinc-200/80 py-20 dark:border-zinc-800/80">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Mari Terhubung
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Hubungi Saya
          </h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Tertarik berdiskusi mengenai proyek web atau kolaborasi? Kirimkan pesan Anda melalui
            formulir di bawah ini.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-card-dark"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Nama Lengkap
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Masukkan nama Anda"
                  value={form.name}
                  onChange={updateField('name')}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Alamat Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="nama@email.com"
                  value={form.email}
                  onChange={updateField('email')}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
              >
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Ceritakan kebutuhan atau pesan Anda..."
                value={form.message}
                onChange={updateField('message')}
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-indigo-500"
            >
              Kirim Pesan
            </button>

            <p className="text-center font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Membuka aplikasi email Anda · tidak ada data yang disimpan
            </p>
          </form>
        </Reveal>
      </div>

      <div
        aria-live="polite"
        className={`pointer-events-none fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-500/30 bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-xl transition-all duration-300 dark:bg-zinc-800 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        Pesan Anda siap dikirim! Aplikasi email akan terbuka.
      </div>
    </section>
  )
}
