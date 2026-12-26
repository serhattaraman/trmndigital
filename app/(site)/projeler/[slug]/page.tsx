import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Arrow } from '@/components/site/Arrow'
import { BeforeAfter } from '@/components/site/BeforeAfter'
import { BulletList, CheckList } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { Gallery } from '@/components/site/Gallery'
import { JsonLd } from '@/components/site/JsonLd'
import { PageHead } from '@/components/site/PageHead'
import { ThemedImage } from '@/components/site/ThemedImage'
import { getProject, getProjects, getProjectsOrNull } from '@/lib/projects'
import { parseBlocks, splitTitle } from '@/lib/richText'
import { projectScene } from '@/lib/scenes'
import { pageMeta } from '@/lib/seo'
import { SITE } from '@/lib/site'
import styles from './project.module.css'

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = async () => (await getProjectsOrNull())?.map(({ slug }) => ({ slug })) ?? []

export async function generateMetadata({ params }: Props) {
  const project = await getProject((await params).slug)
  if (!project) notFound()
  return pageMeta({
    title: `${project.title} | TRMN Digital`,
    description: project.summary || `${project.title} projesi için geliştirdiğimiz özel yazılım ve dijital çözümler.`,
    path: `/projeler/${project.slug}`,
    image: project.images[0]?.url,
  })
}

/** `achieved` marks list items as done; a list of problems must not look like one. */
function RichText({ text, achieved }: { text: string; achieved: boolean }) {
  const List = achieved ? CheckList : BulletList
  return <>{parseBlocks(text).map((block, i) => (block.type === 'list' ? <List key={i} items={block.items} /> : <p key={i}>{block.text}</p>))}</>
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject((await params).slug)
  if (!project) notFound()

  const { name, descriptor } = splitTitle(project.title)
  const projects = await getProjects()
  const position = projects.findIndex(p => p.slug === project.slug)
  const next = projects.length > 1 ? projects[(position + 1) % projects.length] : null
  const scene = projectScene(project.slug)
  const chapters = [
    { title: 'Proje', text: project.description, achieved: false },
    { title: 'Sorun', text: project.problem, achieved: false },
    { title: 'Çözüm', text: project.solution, achieved: true },
    { title: 'Sonuç', text: project.result, achieved: true },
  ].filter((chapter): chapter is typeof chapter & { text: string } => Boolean(chapter.text))

  return (
    <article>
      <PageHead title={name} lead={descriptor} current={name} trail={[{ label: 'Projeler', href: '/projeler' }]} />
      {scene ? (
        <div className={styles.scene}>
          <BeforeAfter name={name} hint before={<ThemedImage scene={scene.before} alt={scene.beforeAlt} first sizes="(min-width: 110rem) 110rem, 100vw" />} after={<ThemedImage scene={scene.after} alt={scene.afterAlt} first sizes="(min-width: 110rem) 110rem, 100vw" />} />
          <p className="container">{scene.note}</p>
        </div>
      ) : null}
      <div className={`container ${styles.body}`}>
        <div className={styles.opening}>
        <Gallery images={project.images.slice(0, 1)} all={project.images} offset={0} large />
        <div className={styles.overview}>
          <p>{project.summary}</p>
          <dl>
            <div><dt>Alan</dt><dd>{project.category}</dd></div>
            {project.technologies.length ? <div><dt>Teknolojiler</dt><dd translate="no">{project.technologies.join(', ')}</dd></div> : null}
          </dl>
        </div>
        </div>
        {chapters.map(chapter => <section key={chapter.title} className={styles.chapter}><h2>{chapter.title}</h2><div><RichText text={chapter.text} achieved={chapter.achieved} /></div></section>)}
        {project.review ? (
          <figure className={styles.review}>
            <blockquote>{project.review.text}</blockquote>
            {project.review.name || project.review.company ? <figcaption>{[project.review.name, project.review.company].filter(Boolean).join(', ')}</figcaption> : null}
          </figure>
        ) : null}
        {project.images.length > 1 ? <section><h2 className={styles.screens}>Ekranlar</h2><Gallery images={project.images.slice(1)} all={project.images} offset={1} /></section> : null}
        {next ? <p className={styles.next}><span>Sıradaki proje</span><Link href={`/projeler/${next.slug}`}>{splitTitle(next.title).name} <Arrow to="right" /></Link></p> : null}
      </div>
      <Cta title="Benzer bir ihtiyacınız mı var?" message={`Merhaba, ${name} projenizi inceledim. Benzer bir sistem hakkında görüşmek istiyorum.`} />
      <JsonLd data={{ '@type': 'CreativeWork', name: project.title, description: project.summary, url: `${SITE.url}/projeler/${project.slug}`, ...(project.images[0] ? { image: project.images[0].url } : {}), creator: { '@id': `${SITE.url}/#business` } }} />
    </article>
  )
}
