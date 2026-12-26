import Link from 'next/link'
import { Hero } from '@/components/home/Hero'
import { ServiceShowcase } from '@/components/home/ServiceShowcase'
import { SolutionPicker } from '@/components/home/SolutionPicker'
import { Arrow } from '@/components/site/Arrow'
import { Cta } from '@/components/site/Cta'
import { PostCard } from '@/components/site/PostCard'
import { ProjectShowcase } from '@/components/site/ProjectShowcase'
import { ThemedImage } from '@/components/site/ThemedImage'
import { NEEDS } from '@/lib/content/needs'
import { POSTS, toCard } from '@/lib/content/posts'
import { getProjectsOrNull, toShowcase } from '@/lib/projects'
import { DESK } from '@/lib/scenes'
import { pageMeta } from '@/lib/seo'
import styles from './home.module.css'

export const revalidate = 60

export const metadata = pageMeta({
  title: 'TRMN Digital | Diyarbakır Yazılım Şirketi & Web Tasarım',
  description: 'Diyarbakır yazılım şirketi TRMN Digital; özel yazılım çözümleri, kurumsal web tasarımı, CRM ve otomasyon sistemleri sunar. İşletmenizi dijitalle büyütün.',
  path: '/',
})

export default async function HomePage() {
  const projects = (await getProjectsOrNull())?.map(toShowcase) ?? []
  const wanted = new Set(NEEDS.map(need => need.project))

  return (
    <>
      <Hero />
      <SolutionPicker projects={Object.fromEntries(projects.filter(p => wanted.has(p.slug)).map(p => [p.slug, p.name]))} />

      {projects.length ? (
        <section id="projeler" className={styles.projects} aria-labelledby="projeler-baslik">
          <h2 id="projeler-baslik" className="sr-only">Projeler, önce ve sonra</h2>
          <ProjectShowcase projects={projects.slice(0, 3)} allHref="/projeler" />
        </section>
      ) : null}

      <section className={`container ${styles.services}`} aria-labelledby="hizmetler-baslik">
        <div className={styles.row}>
          <h2 id="hizmetler-baslik" className={styles.title}>Ne yapıyoruz?</h2>
          <Link href="/hizmetler" className="link">Tüm hizmetler</Link>
        </div>
        <ServiceShowcase />
      </section>

      <section className={styles.about} aria-labelledby="ekip-baslik">
        <div className={styles.desk}><ThemedImage scene={DESK} sizes="100vw" alt="Kahve, keşif görüşmesi notları, akış taslağı ve çalışan ekranı gösteren tablet" /></div>
        <div className={`container ${styles.aboutText}`}>
          <h2 id="ekip-baslik" className={styles.title}>Önce işinizi öğreniriz, sonra kod yazarız</h2>
          <div>
            <p>2024’ten beri Diyarbakır’da, Türkiye’nin her yerindeki işletmelerle çalışıyoruz.</p>
            <p className={styles.links}><Link href="/hakkimizda" className="link">Hakkımızda</Link><Link href="/surec" className="link">Nasıl çalışıyoruz?</Link></p>
          </div>
        </div>
      </section>

      <section className={`container ${styles.blog}`} aria-labelledby="blog-baslik">
        <div className={styles.row}>
          <h2 id="blog-baslik" className={styles.title}>Blogdan</h2>
          <Link href="/blog" className={styles.all}>Tüm yazılar <Arrow to="right" /></Link>
        </div>
        <ul className={styles.posts}>
          {POSTS.slice(0, 3).map(post => <li key={post.slug}><PostCard post={toCard(post)} /></li>)}
        </ul>
      </section>

      <Cta />
    </>
  )
}
