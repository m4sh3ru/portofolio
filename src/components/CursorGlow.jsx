import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

export default function CursorGlow() {
  const x = useMotionValue(-600)
  const y = useMotionValue(-600)
  const springX = useSpring(x, { stiffness: 55, damping: 18, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 55, damping: 18, mass: 0.5 })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return undefined

    const onPointerMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [x, y, reduce])

  if (reduce) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ left: springX, top: springY }}
      className="pointer-events-none fixed z-[1] hidden size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_62%)] blur-2xl md:block"
    />
  )
}
