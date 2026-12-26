'use client'
import { useEffect, useRef, type ReactNode } from 'react'

/** Moves the desk by a few pixels against a mouse. Touch screens and reduced motion get none of it. */
export function HeroStage({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = root.current
    if (!el || !matchMedia('(hover: hover) and (pointer: fine) and (min-width: 60rem) and (prefers-reduced-motion: no-preference)').matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--x', String(e.clientX / innerWidth - 0.5))
        el.style.setProperty('--y', String(e.clientY / innerHeight - 0.5))
      })
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    return () => { cancelAnimationFrame(frame); el.removeEventListener('pointermove', onMove) }
  }, [])
  return <section ref={root} className={className} aria-label="Giriş">{children}</section>
}
