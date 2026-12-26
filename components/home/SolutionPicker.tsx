'use client'
import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { Arrow } from '@/components/site/Arrow'
import { ThemedImage } from '@/components/site/ThemedImage'
import { NEEDS } from '@/lib/content/needs'
import { tile } from '@/lib/scenes'
import styles from './SolutionPicker.module.css'

/** `projects`: name by address, only for projects that are published now. */
export function SolutionPicker({ projects }: { projects: Record<string, string> }) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const id = useId()
  const need = NEEDS[index]
  const project = need.project && projects[need.project]?.replace(/\s*\(.*\)$/, '')

  useEffect(() => {
    if (!open) return
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  useEffect(() => {
    if (open) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active, id])

  const show = () => { setActive(index); setOpen(true) }
  const choose = (i: number) => { setIndex(i); setActive(i); setOpen(false) }

  function onKeyDown(e: React.KeyboardEvent) {
    const last = NEEDS.length - 1
    const move: Record<string, number> = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last }
    if (e.key in move) { e.preventDefault(); if (open) setActive(move[e.key]); else show(); return }
    if (e.key === 'Escape' && open) { e.preventDefault(); setOpen(false); return }
    if ((e.key === 'Enter' || e.key === ' ') && open) { e.preventDefault(); choose(active); return }
    if (e.key === 'Tab') { setOpen(false); return }
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || e.key === ' ') return
    const now = e.timeStamp
    typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : '') + e.key.toLocaleLowerCase('tr'), at: now }
    const hit = NEEDS.findIndex(n => n.label.toLocaleLowerCase('tr').startsWith(typed.current.text))
    if (hit >= 0) { if (!open) setOpen(true); setActive(hit) }
  }

  return (
    <section className={styles.picker} aria-labelledby={`${id}-baslik`}>
      <div className={`container ${styles.bar}`}>
        <h2 id={`${id}-baslik`}>Neyi kolaylaştıralım?</h2>
        <div className={styles.sentence}>
          <div ref={root} className={styles.select}>
            <button
              type="button" role="combobox" className={styles.trigger}
              aria-expanded={open} aria-haspopup="listbox" aria-controls={`${id}-liste`} aria-label={`${need.object}, kolaylaştırmak istediğiniz iş`}
              aria-activedescendant={open ? `${id}-${active}` : undefined}
              onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}
            >
              {need.object}
              <svg viewBox="0 0 14 9" aria-hidden><path d="m1.500 1.500 5.500 5.500 5.500-5.500" /></svg>
            </button>
            <ul id={`${id}-liste`} role="listbox" aria-label="Kolaylaştırmak istediğiniz iş" className={styles.list} hidden={!open}>
              {NEEDS.map((item, i) => (
                <li key={item.key} id={`${id}-${i}`} role="option" aria-selected={i === index} data-active={i === active} onPointerMove={() => { if (active !== i) setActive(i) }} onClick={() => choose(i)}>{item.label}</li>
              ))}
            </ul>
          </div>
          <span>{need.verb} istiyorum</span>
        </div>
      </div>
      <div className={styles.result}>
        <ol className={styles.flow} aria-label={`${need.label}: iş akışı`}>
          {need.flow.map(([name, caption], i) => (
            <li key={`${need.key}-${i}`} style={{ animationDelay: `${i * 70}ms` }}>
              <div className={styles.photo}><ThemedImage scene={tile(name)} alt="" sizes="(max-width: 47.99rem) 50vw, 25vw" /></div>
              <p><span>{i + 1}</span>{caption}</p>
            </li>
          ))}
        </ol>
        <div className={`container ${styles.foot}`}>
          <p aria-live="polite">{need.text}</p>
          <div>
            {project ? <Link href={`/projeler/${need.project}`} className="link">Benzer iş: {project}</Link> : <Link href={need.service.href} className="link">{need.service.label}</Link>}
            <Link href={`/iletisim?ihtiyac=${need.key}`} className="btn btn-primary">Bunu konuşalım <Arrow to="out" /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
