import Link from 'next/link'
import { postScene } from '@/lib/content/postScenes'
import type { CardPost } from '@/lib/content/posts'
import { ThemedImage } from './ThemedImage'
import styles from './PostCard.module.css'

/** `lead`: the large opening article of the blog. */
export function PostCard({ post: card, lead, level = 'h3' }: { post: CardPost; lead?: boolean; level?: 'h2' | 'h3' }) {
  const Heading = level
  return (
    <article className={lead ? `${styles.card} ${styles.lead}` : styles.card}>
      <div className={styles.photo}><ThemedImage scene={postScene(card.slug)} alt="" first={lead} sizes={lead ? '(max-width: 59.99rem) 100vw, 60vw' : '(max-width: 47.99rem) 100vw, 33vw'} /></div>
      <div>
        <p className={styles.meta}><span>{card.category}</span><span>{card.minutes} dk okuma</span></p>
        <Heading><Link href={`/blog/${card.slug}`}>{card.title}</Link></Heading>
        {lead ? <p className={styles.excerpt}>{card.excerpt}</p> : null}
        {lead ? <time dateTime={card.date}>{card.dateLabel}</time> : null}
      </div>
    </article>
  )
}
