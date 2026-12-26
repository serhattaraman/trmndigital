import type { ReactNode } from 'react'
import styles from './Section.module.css'

type Props = { title: string; lead?: ReactNode; tone?: 'plain' | 'sunken'; children: ReactNode }

const TONE = { plain: styles.plain, sunken: styles.sunken } as const

/** Heading on the left, content on the right. */
export function Section({ title, lead, tone = 'plain', children }: Props) {
  return (
    <section className={`${styles.section} ${TONE[tone]}`}>
      <div className={`container ${styles.split}`}>
        <div className={styles.heading}><h2>{title}</h2>{lead ? <p>{lead}</p> : null}</div>
        <div className={styles.content}>{children}</div>
      </div>
    </section>
  )
}

/** Heading above full-width content. */
export function WideSection({ title, lead, tone = 'plain', children }: Props) {
  return (
    <section className={`${styles.section} ${TONE[tone]}`}>
      <div className="container">
        <div className={`${styles.heading} ${styles.above}`}><h2>{title}</h2>{lead ? <p>{lead}</p> : null}</div>
        {children}
      </div>
    </section>
  )
}
