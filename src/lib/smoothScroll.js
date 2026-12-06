import Lenis from 'lenis'

let lenis = null

export function initSmoothScroll() {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  if (lenis) return () => {}

  lenis = new Lenis({
    lerp: 0.09,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
  })

  let rafId = 0
  const raf = (time) => {
    lenis.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  return () => {
    cancelAnimationFrame(rafId)
    lenis.destroy()
    lenis = null
  }
}

export function scrollToId(id) {
  const target = document.getElementById(id)
  if (!target) return

  if (lenis) {
    // Let CSS `scroll-margin-top` handle the fixed header offset.
    lenis.scrollTo(target, { offset: 0, duration: 1.2 })
    return
  }

  const top = target.getBoundingClientRect().top + window.scrollY - 88
  window.scrollTo({ top, behavior: 'smooth' })
}

export function setScrollLocked(locked) {
  if (typeof document === 'undefined') return

  if (locked) {
    lenis?.stop()
    document.body.classList.add('scroll-locked')
  } else {
    document.body.classList.remove('scroll-locked')
    lenis?.start()
  }
}
