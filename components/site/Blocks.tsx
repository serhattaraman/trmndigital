import type { ReactNode } from 'react'
import { Check, X } from 'lucide-react'
import { JsonLd } from './JsonLd'
import styles from './Blocks.module.css'

export type Item = { title: string; text: string }
export type Question = { q: string; a: string }

/** Term and explanation, one per row. */
export function Rows({ items }: { items: Item[] }) {
  return <dl className={styles.rows}>{items.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
}

export function CheckList({ items }: { items: string[] }) {
  return <ul className={styles.list}>{items.map(item => <li key={item}><Check size={20} aria-hidden className={styles.yes} />{item}</li>)}</ul>
}

export function BulletList({ items }: { items: string[] }) {
  return <ul className={styles.bullets}>{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function CrossList({ items }: { items: string[] }) {
  return <ul className={styles.list}>{items.map(item => <li key={item}><X size={20} aria-hidden className={styles.no} />{item}</li>)}</ul>
}

/** Two states of the same business, side by side. */
export function Compare({ before, after }: { before: { title: string; items: string[] }; after: { title: string; items: string[] } }) {
  return (
    <div className={styles.compare}>
      <div><h3>{before.title}</h3><CrossList items={before.items} /></div>
      <div><h3>{after.title}</h3><CheckList items={after.items} /></div>
    </div>
  )
}

/** Input → rule → result, for services that connect systems. */
export function Flow({ steps }: { steps: { label: string; items: string[] }[] }) {
  return (
    <ol className={styles.flow}>
      {steps.map(step => <li key={step.label}><h3>{step.label}</h3><ul>{step.items.map(item => <li key={item}>{item}</li>)}</ul></li>)}
    </ol>
  )
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className={styles.prose}>{children}</div>
}

export function Faq({ items }: { items: Question[] }) {
  return (
    <div className={styles.faq}>
      {items.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}
    </div>
  )
}

export function FaqJsonLd({ items }: { items: Question[] }) {
  return <JsonLd data={{ '@type': 'FAQPage', mainEntity: items.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) }} />
}

export type Package = { title: string; text: string; features: string[]; action: ReactNode }
export function Packages({ items }: { items: Package[] }) {
  return (
    <div className={styles.packages}>
      {items.map(item => (
        <div key={item.title}>
          <h3>{item.title}</h3><p>{item.text}</p><CheckList items={item.features} />{item.action}
        </div>
      ))}
    </div>
  )
}
