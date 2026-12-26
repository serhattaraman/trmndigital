'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import styles from './BeforeAfter.module.css'

const START = 50

/**
 * Two layers shot from the same spot, wiped by a handle. The position lives in
 * one CSS variable, so dragging never re-renders React. Four ways to use it:
 * drag, tap, arrow keys on the handle, and the "Önce" / "Sonra" buttons.
 */
export function BeforeAfter({ name, before, after, hint }: { name: string; before: ReactNode; after: ReactNode; hint?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const handle = useRef<HTMLButtonElement>(null)
  const value = useRef(START)
  const drag = useRef<{ id: number; x: number; y: number; on: boolean } | null>(null)

  function set(next: number, glide = false) {
    value.current = Math.min(100, Math.max(0, next))
    root.current?.toggleAttribute('data-glide', glide)
    root.current?.style.setProperty('--at', `${value.current}%`)
    const shown = Math.round(value.current)
    handle.current?.setAttribute('aria-valuenow', String(shown))
    handle.current?.setAttribute('aria-valuetext', shown >= 95 ? 'Tamamı önce' : shown <= 5 ? 'Tamamı sonra' : `Yüzde ${shown} önce, yüzde ${100 - shown} sonra`)
  }
  const at = (x: number) => { const box = root.current!.getBoundingClientRect(); return ((x - box.left) / box.width) * 100 }

  // Once, when it first comes into view: a short sway shows that it moves.
  useEffect(() => {
    const el = root.current
    if (!hint || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timers: number[] = []
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      for (const [ms, to] of [[350, 62], [1050, 40], [1750, START]]) timers.push(window.setTimeout(() => { if (!drag.current && el.hasAttribute('data-untouched')) set(to, true) }, ms))
    }, { threshold: 0.6 })
    observer.observe(el)
    return () => { observer.disconnect(); timers.forEach(clearTimeout) }
  }, [hint])

  const touched = () => root.current?.removeAttribute('data-untouched')

  return (
    <div
      ref={root} className={styles.compare} data-untouched="" role="group" aria-label={`${name}: önce ve sonra`}
      onPointerDown={e => {
        if (e.button || (e.target as HTMLElement).closest('[data-side]')) return
        touched()
        const mouse = e.pointerType === 'mouse'
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, on: mouse }
        if (mouse) { e.currentTarget.setPointerCapture(e.pointerId); set(at(e.clientX)) }
      }}
      onPointerMove={e => {
        const d = drag.current
        if (!d || d.id !== e.pointerId) return
        // A finger that moves down is scrolling: the browser takes it over
        // (touch-action: pan-y) and sends pointercancel.
        if (!d.on) {
          if (Math.abs(e.clientX - d.x) < 6 || Math.abs(e.clientX - d.x) < Math.abs(e.clientY - d.y)) return
          d.on = true
          e.currentTarget.setPointerCapture(e.pointerId)
        }
        set(at(e.clientX))
      }}
      onPointerUp={e => {
        const d = drag.current
        drag.current = null
        if (d && !d.on) set(at(e.clientX), true) // a tap
      }}
      onPointerCancel={() => { drag.current = null }}
    >
      <div className={styles.layer}>{after}</div>
      <div className={`${styles.layer} ${styles.before}`}>{before}</div>
      <button type="button" data-side="" className={styles.left} onClick={() => { touched(); set(100, true) }}>Önce</button>
      <button type="button" data-side="" className={styles.right} onClick={() => { touched(); set(0, true) }}>Sonra</button>
      <div className={styles.divider} aria-hidden />
      <button
        ref={handle} type="button" role="slider" className={styles.handle} aria-label={`${name}, önce ve sonra arasındaki sınır`}
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={START} aria-valuetext="Yüzde 50 önce, yüzde 50 sonra"
        onKeyDown={e => {
          const v = value.current
          const to: Record<string, number> = { ArrowLeft: v - 5, ArrowDown: v - 5, ArrowRight: v + 5, ArrowUp: v + 5, PageDown: v - 20, PageUp: v + 20, Home: 0, End: 100 }
          if (!(e.key in to)) return
          e.preventDefault(); touched(); set(to[e.key], true)
        }}
      >
        <svg viewBox="0 0 28 14" aria-hidden><path d="M7.500 1.500 2 7l5.500 5.500M20.500 1.500 26 7l-5.500 5.500" /></svg>
      </button>
    </div>
  )
}
