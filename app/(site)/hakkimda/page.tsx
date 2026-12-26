import Link from 'next/link'
import { CheckList, Prose, Rows } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { JsonLd } from '@/components/site/JsonLd'
import { PageHead } from '@/components/site/PageHead'
import { Section } from '@/components/site/Section'
import { pageMeta } from '@/lib/seo'
import { SITE } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Hakkımda | Serhat Taraman — Özel Yazılım Geliştirici',
  description: 'Diyarbakır merkezli özel yazılım geliştirici Serhat Taraman hakkında. Yönetim paneli, CRM ve özel web sistemi geliştirme uzmanlığı.',
  path: '/hakkimda',
})

export default function FounderPage() {
  return (
    <>
      <PageHead current="Serhat Taraman" trail={[{ label: 'Hakkımızda', href: '/hakkimizda' }]} title="Serhat Taraman" lead="Özel yazılım geliştirici, TRMN Digital’in kurucusu. Bağlar, Diyarbakır.">
        <Link href="/teklif-al" className="btn btn-primary">Proje başlatalım</Link>
        <Link href="/projeler" className="btn btn-secondary">Projeler</Link>
      </PageHead>
      <Section title="“Site yaparım” değil, “sisteminizi geliştiririm”">
        <Prose>
          <p>Bir işletmenin dijital dönüşümü, sıradan bir web sitesi yapmaktan farklıdır. Kurumun iç süreçlerini anlamak, veri akışını kavramak ve bu yapıyı yazılıma dönüştürmek benim uzmanlık alanım.</p>
          <p>Yönetim paneli, CRM, iş takip sistemi, eğitim yönetimi, raporlama platformu. Dışarıdan basit görünen ama işletmenin bütün işleyişini taşıyan yazılımlar bunlar. Geliştirirken yalnızca tekniği değil, işin kendisini de öğreniyorum.</p>
          <p>Her projeye ihtiyaç analiziyle başlıyor, sonunda yalnızca yazılım değil bir çalışma altyapısı teslim ediyorum. Diyarbakır’dayım; Türkiye’nin her yerindeki işletmelerle uzaktan da çalışıyorum.</p>
        </Prose>
      </Section>
      <Section title="Uzmanlık alanlarım" tone="sunken">
        <CheckList items={['Özel yönetim paneli', 'CRM ve aday takip sistemleri', 'Eğitim yönetim yazılımları', 'Raporlama ekranları', 'Form ve başvuru sistemleri', 'API entegrasyonları ve otomasyon', 'Veritabanı tasarımı', 'Kurumsal web siteleri ve teknik SEO']} />
      </Section>
      <Section title="Çalışma biçimim">
        <Rows items={[
          { title: 'Özgün çözüm', text: 'Hazır tema veya kalıp yok; işinize özel yazılmış, sürdürülebilir kod.' },
          { title: 'Öngörülebilir takvim', text: 'Başta net zaman planı, düzenli ilerleme bildirimi.' },
          { title: 'Anlaşılır iletişim', text: 'Süreci anlarsınız, kararları siz verirsiniz.' },
          { title: 'Uzun vadeli destek', text: 'Teslimden sonra yeni özellik ve teknik destek için ulaşabilirsiniz.' },
        ]} />
      </Section>
      <Cta title="Projenizi konuşalım" text="İlk görüşme ücretsiz. Aklınızdaki sistemi anlatın, bir yol haritası çıkaralım." />
      <JsonLd data={{ '@type': 'Person', name: 'Serhat Taraman', jobTitle: 'Özel yazılım geliştirici', url: `${SITE.url}/hakkimda`, worksFor: { '@id': `${SITE.url}/#business` } }} />
    </>
  )
}
