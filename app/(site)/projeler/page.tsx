import { Cta } from '@/components/site/Cta'
import { JsonLd } from '@/components/site/JsonLd'
import { PageHead } from '@/components/site/PageHead'
import { ProjectList } from '@/components/site/ProjectList'
import { ProjectShowcase } from '@/components/site/ProjectShowcase'
import { ReloadButton } from '@/components/site/ReloadButton'
import { getProjectsOrNull, toShowcase, toTile } from '@/lib/projects'
import { pageMeta } from '@/lib/seo'
import { SITE, whatsapp } from '@/lib/site'
import styles from '../message.module.css'

export const revalidate = 60

export const metadata = pageMeta({
  title: 'Projeler & Portföy | Geliştirilen Özel Yazılım Sistemleri',
  description: 'Aday takip sistemi, eğitim yönetim paneli, CRM, raporlama dashboard’u ve kurumsal web siteleri — geliştirilen projelerin portföyü.',
  path: '/projeler',
})

export default async function ProjectsPage() {
  const projects = await getProjectsOrNull()
  return (
    <>
      <PageHead current="Projeler" title="Geliştirdiğimiz projeler" lead="Her biri gerçek bir ihtiyaç için yapıldı. Çizgiyi kaydırın, farkı görün." />
      {projects?.length ? (
        <>
          <section aria-labelledby="once-sonra"><h2 id="once-sonra" className="sr-only">Önce ve sonra</h2><ProjectShowcase projects={projects.map(toShowcase)} /></section>
          <ProjectList projects={projects.map(toTile)} />
        </>
      ) : (
        <div className={`container ${styles.message}`}>
          <h2>{projects ? 'Henüz yayınlanmış proje yok.' : 'Projeler şu anda yüklenemedi.'}</h2>
          <p>{projects ? 'Yakında burada olacaklar.' : 'Birkaç dakika sonra yeniden deneyin.'} Örnekleri WhatsApp’tan da paylaşabiliriz.</p>
          <div className="actions">
            {projects ? null : <ReloadButton />}
            <a href={whatsapp('Merhaba, yaptığınız projelerden örnek görmek istiyorum.')} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp’tan iste</a>
          </div>
        </div>
      )}
      <Cta title="Benzer bir sistem mi istiyorsunuz?" message="Merhaba, portföyü inceledim. Benim işletmem için de benzer bir sistem istiyorum." />
      {projects?.length ? <JsonLd data={{ '@type': 'ItemList', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `${SITE.url}/projeler/${p.slug}` })) }} /> : null}
    </>
  )
}
