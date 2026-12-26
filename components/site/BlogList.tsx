'use client'
import { useDeferredValue, useState } from 'react'
import type { CardPost } from '@/lib/content/posts'
import { PostCard } from './PostCard'
import styles from './BlogList.module.css'

const fold = (text: string) => text.toLocaleLowerCase('tr')

export function BlogList({ posts }: { posts: CardPost[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const term = fold(useDeferredValue(query).trim())
  const categories = [...new Set(posts.map(post => post.category))].sort((a, b) => a.localeCompare(b, 'tr'))
  const shown = posts.filter(post => (!category || post.category === category) && (!term || fold(`${post.title} ${post.excerpt} ${post.category}`).includes(term)))

  const filtered = Boolean(term || category)

  return (
    <div className={`container ${styles.wrap}`}>
      <div className={styles.tools}>
        <div className="field"><label htmlFor="blog-ara">Yazılarda ara</label><input id="blog-ara" type="search" className="input" value={query} onChange={e => setQuery(e.target.value)} autoComplete="off" /></div>
        <div className={styles.topics} role="group" aria-label="Konuya göre süz">
          {['', ...categories].map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item || 'Tümü'}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{shown.length} yazı</p>
      {shown.length ? (
        <ul className={styles.list}>
          {shown.map((post, i) => <li key={post.slug} className={!filtered && i === 0 ? styles.lead : undefined}><PostCard post={post} level="h2" lead={!filtered && i === 0} /></li>)}
        </ul>
      ) : (
        <div className={styles.empty}>
          <p>Aramanıza uyan yazı yok.</p>
          <button type="button" className="btn btn-secondary" onClick={() => { setQuery(''); setCategory('') }}>Aramayı temizle</button>
        </div>
      )}
    </div>
  )
}
