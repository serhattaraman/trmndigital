'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { projectScene } from '@/lib/scenes'
import { Arrow } from './Arrow'
import { BeforeAfter } from './BeforeAfter'
import { ThemedImage, type Scene } from './ThemedImage'
import styles from './ProjectShowcase.module.css'

export type ShowcaseProject = { slug: string; name: string; summary: string; image: string | null }

const layer = (scene: Scene, alt: string) => <ThemedImage scene={scene} alt={alt} sizes="(min-width: 110rem) 110rem, 100vw" />
const two = (n: number) => String(n).padStart(2, '0')

/** One project at a time: its desk before, its screen after. */
export function ProjectShowcase({ projects, allHref }: { projects: ShowcaseProject[]; allHref?: string }) {
  const [index, setIndex] = useState(0)
  const [moved, setMoved] = useState(false)
  const count = projects.length
  const project = projects[index]
  const next = projects[(index + 1) % count]
  const scene = projectScene(project.slug)
  const upcoming = projectScene(next.slug)
  const go = (by: number) => { setIndex(i => (i + by + count) % count); setMoved(true) }

  return (
    <div className={styles.showcase} role="group" aria-roledescription="proje gösterimi" aria-label="Projeler, önce ve sonra">
      <div className={`container ${styles.head}`} aria-live="polite">
        <h3>{project.name}</h3>
        <Link href={`/projeler/${project.slug}`} className={styles.open} aria-label={`Projeyi incele: ${project.name}`}>Projeyi incele <Arrow to="out" /></Link>
      </div>
      <div className={styles.stage}>
        <div key={project.slug} className={styles.slide}>
          {scene
            ? <BeforeAfter name={project.name} hint={!moved} before={layer(scene.before, scene.beforeAlt)} after={layer(scene.after, scene.afterAlt)} />
            : <div className={styles.plain}>{project.image ? <Image src={project.image} alt={`${project.name}, ekran görüntüsü`} fill sizes="100vw" /> : null}</div>}
        </div>
        {/* Loads the next pair while this one is being looked at. */}
        {count > 1 && upcoming ? <div className={styles.upcoming} aria-hidden>{layer(upcoming.before, '')}{layer(upcoming.after, '')}</div> : null}
      </div>
      <div className={`container ${styles.foot}`}>
        <p className={styles.count}><span className="sr-only">Proje </span>{two(index + 1)} / {two(count)}</p>
        <div className={styles.progress} aria-hidden><span style={{ transform: `scaleX(${(index + 1) / count})` }} /></div>
        <div className={styles.steps}>
          <button type="button" onClick={() => go(-1)} aria-label="Önceki proje"><Arrow to="left" /></button>
          <button type="button" onClick={() => go(1)} aria-label={`Sonraki proje: ${next.name}`}><span>{next.name}</span><Arrow to="right" /></button>
        </div>
        {allHref ? <Link href={allHref} className={styles.all}>Tüm projeler</Link> : null}
        {scene?.note ? <p className={styles.note}>{scene.note}</p> : null}
      </div>
    </div>
  )
}
