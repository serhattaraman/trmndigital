import { notFound } from 'next/navigation'
import { Cta } from '@/components/site/Cta'
import { JsonLd } from '@/components/site/JsonLd'
import { PageHead } from '@/components/site/PageHead'
import { PostCard } from '@/components/site/PostCard'
import { ThemedImage } from '@/components/site/ThemedImage'
import { POSTS, formatDate, getPost, readingMinutes, toCard } from '@/lib/content/posts'
import { postScene } from '@/lib/content/postScenes'
import { pageMeta } from '@/lib/seo'
import { SITE } from '@/lib/site'
import styles from './post.module.css'

export const dynamicParams = false
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) return {}
  return pageMeta({ title: `${post.title} | TRMN Digital Blog`, description: post.excerpt, path: `/blog/${post.slug}`, article: { published: post.date } })
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  const others = [...POSTS.filter(p => p.slug !== post.slug)].sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3)

  return (
    <>
      <article>
        <PageHead title={post.title} current={post.title} trail={[{ label: 'Blog', href: '/blog' }]} lead={post.excerpt} />
        <div className={styles.cover}><ThemedImage scene={postScene(post.slug)} alt="" sizes="100vw" first /></div>
        <div className={`container ${styles.layout}`}>
          <p className={styles.meta}><time dateTime={post.date}>{formatDate(post.date)}</time><span>{post.category}</span><span>{readingMinutes(post)} dk okuma</span></p>
          <div className={styles.text}>
            {post.content.map((block, i) => (block.startsWith('## ') ? <h2 key={i}>{block.slice(3)}</h2> : <p key={i}>{block}</p>))}
          </div>
        </div>
      </article>
      <aside className={`container ${styles.more}`} aria-labelledby="diger">
        <h2 id="diger">Okumaya devam edin</h2>
        <ul>{others.map(other => <li key={other.slug}><PostCard post={toCard(other)} /></li>)}</ul>
      </aside>
      <Cta />
      <JsonLd data={{ '@type': 'Article', headline: post.title, description: post.excerpt, datePublished: post.date, inLanguage: 'tr', mainEntityOfPage: `${SITE.url}/blog/${post.slug}`, image: `${SITE.url}/og-image.png`, author: { '@type': 'Organization', name: SITE.name, url: SITE.url }, publisher: { '@id': `${SITE.url}/#business` } }} />
    </>
  )
}
