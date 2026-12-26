'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Arrow } from '@/components/site/Arrow'
import { ThemedImage } from '@/components/site/ThemedImage'
import { MAIN_SERVICES } from '@/lib/content/mainServices'
import { service } from '@/lib/scenes'
import styles from './ServiceShowcase.module.css'

/** Phones: picture, name, sentence, one after another. Desktop: the list picks the picture. */
export function ServiceShowcase() {
  const [active, setActive] = useState(0)
  return (
    <ol className={styles.list}>
      {MAIN_SERVICES.map((item, i) => (
        <li key={item.scene} data-active={i === active} onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(i) }} onFocus={() => setActive(i)}>
          <div className={styles.photo}><ThemedImage scene={service(item.scene)} alt={item.alt} sizes="(max-width: 59.99rem) 100vw, 58vw" /></div>
          <Link href={item.href} className={styles.text}>
            <span className={styles.number} aria-hidden>{String(i + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <Arrow to="right" />
          </Link>
        </li>
      ))}
    </ol>
  )
}
