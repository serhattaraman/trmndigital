import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CheckList, Compare, Faq, FaqJsonLd, Flow, Rows } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { JsonLd } from '@/components/site/JsonLd'
import { PageHead } from '@/components/site/PageHead'
import { RelatedProjects } from '@/components/site/RelatedProjects'
import { Screen } from '@/components/site/Screen'
import { Section, WideSection } from '@/components/site/Section'
import { MAIN_SERVICES } from '@/lib/content/mainServices'
import { STEPS } from '@/lib/content/process'
import { SERVICES, getService, type Service } from '@/lib/content/services'
import { getProjectsIfAvailable, thumbnail } from '@/lib/projects'
import { splitTitle } from '@/lib/richText'
import { service as serviceScene } from '@/lib/scenes'
import { pageMeta } from '@/lib/seo'
import { SITE, whatsapp } from '@/lib/site'
import styles from './service.module.css'

export const revalidate = 300
export const dynamicParams = false // unknown services are a real 404

export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug)
  if (!service) return {}
  return pageMeta({ title: `${service.title} | TRMN Digital`, description: service.metaDesc, path: `/hizmetler/${service.slug}`, canonical: service.canonical })
}

async function ProjectShot({ slug }: { slug: string }) {
  const project = (await getProjectsIfAvailable()).find(p => p.slug === slug)
  const image = project && thumbnail(project)
  if (!image) return null
  const { name } = splitTitle(project.title)
  return <Screen src={image} alt={`${name} projesinden ekran görüntüsü`} eager caption={<Link href={`/projeler/${slug}`} className="link">{name}</Link>} />
}

function Explanation({ visual }: { visual: Service['visual'] }) {
  if (visual.kind === 'flow') return <WideSection title="Akış nasıl çalışır?"><Flow steps={visual.steps} /></WideSection>
  if (visual.kind === 'compare') return <WideSection title="Ne değişir?"><Compare before={{ title: 'Bugün', items: visual.before }} after={{ title: 'Sistemle', items: visual.after }} /></WideSection>
  return null
}

/** Photograph of the main service this page belongs to. */
const SCENES: Record<string, string> = {
  'ozel-yazilim': 'ozel-yazilim', 'yonetim-paneli': 'ozel-yazilim', 'yapay-zeka': 'yapay-zeka', otomasyon: 'otomasyon', 'form-basvuru': 'otomasyon',
  'api-entegrasyon': 'api', 'kurumsal-web-sitesi': 'web', 'landing-page': 'web', 'seo-tanitim': 'ads-seo',
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug)
  if (!service) notFound()
  const picture = MAIN_SERVICES.find(item => item.scene === SCENES[service.slug])

  return (
    <>
      <PageHead
        title={service.title} lead={service.lead} current={service.title} trail={[{ label: 'Hizmetler', href: '/hizmetler' }]}
        {...(picture ? { scene: { image: serviceScene(picture.scene), alt: picture.alt } } : service.visual.kind === 'project' ? { aside: <ProjectShot slug={service.visual.slug} /> } : {})}
      >
        <Link href="/teklif-al" className="btn btn-primary">Teklif al</Link>
        <a href={whatsapp(`Merhaba, ${service.title} hizmetiniz hakkında bilgi almak istiyorum.`)} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp’tan sor</a>
      </PageHead>

      <Section title="Hangi sorunu çözer?" lead={service.about}><Rows items={service.problems} /></Section>
      <Explanation visual={service.visual} />
      <section className={styles.scope}>
        <div className={`container ${styles.columns}`}>
          <div><h2>Elinizde ne olur?</h2><CheckList items={service.deliverables} /></div>
          <div><h2>Kimler için?</h2><ul className={styles.who}>{service.whoFor.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>
      </section>
      <RelatedProjects slugs={service.relatedProjects} />
      <Section title="Teklif nasıl hazırlanır?" tone="sunken" lead={<Link href="/surec" className="link">Sürecin tamamı</Link>}>
        <Rows items={STEPS.slice(0, 3).map(step => ({ title: step.title, text: step.short }))} />
      </Section>
      <Section title="Sık sorulanlar"><Faq items={service.faqs} /></Section>
      <Cta message={`Merhaba, ${service.title} hakkında görüşmek istiyorum.`} />

      <FaqJsonLd items={service.faqs} />
      <JsonLd data={{ '@type': 'Service', name: service.title, description: service.metaDesc, url: `${SITE.url}${service.canonical ?? `/hizmetler/${service.slug}`}`, areaServed: ['Diyarbakır', 'Türkiye'], provider: { '@id': `${SITE.url}/#business` } }} />
    </>
  )
}
