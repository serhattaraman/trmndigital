import type { ReactNode } from 'react'
import Link from 'next/link'
import { SITE } from '@/lib/site'
import { ThemedImage, type Scene } from './ThemedImage'
import { JsonLd } from './JsonLd'
import styles from './PageHead.module.css'

export type Crumb = { label: string; href: string }

export function PageHead({ title, lead, trail, current, children, aside, scene }: {
  title: string
  lead?: ReactNode
  /** Pages between the home page and this one. */
  trail?: Crumb[]
  /** Short name of this page for the breadcrumb. */
  current: string
  children?: ReactNode
  aside?: ReactNode
  /** Photograph that fills the right half, up to the edge of the window. */
  scene?: { image: Scene; alt: string }
}) {
  const crumbs = [{ label: 'Ana sayfa', href: '/' }, ...(trail ?? [])]
  return (
    <div className={scene ? `${styles.head} ${styles.pictured}` : styles.head}>
      {scene ? <div className={styles.photo}><ThemedImage scene={scene.image} alt={scene.alt} first sizes="(max-width: 59.99rem) 100vw, 52vw" /></div> : null}
      <div className={`container ${styles.body} ${aside ? styles.withAside : ''}`}>
        <div>
          <nav aria-label="Sayfa yolu">
            <ol className={styles.crumbs}>
              {crumbs.map(crumb => <li key={crumb.href}><Link href={crumb.href}>{crumb.label}</Link></li>)}
              <li aria-current="page">{current}</li>
            </ol>
          </nav>
          <h1 className={styles.title}>{title}</h1>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
          {children ? <div className={`actions ${styles.actions}`}>{children}</div> : null}
        </div>
        {aside}
      </div>
      <JsonLd data={{
        '@type': 'BreadcrumbList',
        itemListElement: [
          ...crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.label, item: SITE.url + crumb.href })),
          { '@type': 'ListItem', position: crumbs.length + 1, name: current },
        ],
      }} />
    </div>
  )
}
