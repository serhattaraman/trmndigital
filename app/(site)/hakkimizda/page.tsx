import Link from 'next/link'
import { Prose, Rows } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { RelatedProjects } from '@/components/site/RelatedProjects'
import { Section } from '@/components/site/Section'
import { ThemedImage } from '@/components/site/ThemedImage'
import { DESK } from '@/lib/scenes'
import { pageMeta } from '@/lib/seo'
import { SITE } from '@/lib/site'
import styles from './hakkimizda.module.css'

export const revalidate = 300

export const metadata = pageMeta({
  title: 'Hakkımızda | TRMN Digital — Profesyonel Dijital Çözüm Ajansı',
  description: 'TRMN Digital, işletmelerin dijitalde daha profesyonel görünmesi ve süreçlerini verimli yönetmesi için web tasarım, özel yazılım ve dijital reklam çözümleri sunan bir ajanstır.',
  path: '/hakkimizda',
})

export default function AboutPage() {
  return (
    <>
      <PageHead current="Hakkımızda" title="Site değil, çalışan sistem teslim ediyoruz" lead="TRMN Digital, 2024’te Diyarbakır’da kurulan bir yazılım şirketi. Yazılım, web ve otomasyonu aynı masada ele alıyoruz." />
      <div className={styles.desk}><ThemedImage scene={DESK} first sizes="100vw" alt="Çalışma masası: kahve, keşif görüşmesi notları, akış taslağı ve çalışan ekranı gösteren tablet" /></div>
      <Section title="Biz kimiz?">
        <Prose>
          <p>İşletmelerin daha profesyonel görünmesi, daha çok müşteriye ulaşması ve günlük işlerini daha kolay yönetmesi için çalışıyoruz.</p>
          <p>Kurumsal web tasarım, özel yazılım, Google Ads yönetimi ve otomasyon üzerine uzmanlaştık. “Her markaya aynı tasarım” anlayışını doğru bulmuyoruz; her işin kendi sırası, kendi dili ve kendi müşterisi var.</p>
          <p>Kurucumuz Serhat Taraman’ı <Link href="/hakkimda" className="link">kendi sayfasından</Link> tanıyabilirsiniz.</p>
        </Prose>
      </Section>
      <Section title="Nasıl çalışırız?" tone="sunken">
        <Rows items={[
          { title: 'Önce iş, sonra kod', text: 'Süreci anlamadan ekran çizmeyiz. İhtiyacınız yazılım değilse bunu da söyleriz.' },
          { title: 'Yazılı takvim', text: 'Kapsam, tarih ve fiyat başta yazılır; ilerlemeyi her hafta paylaşırız.' },
          { title: 'Anlaşılır dil', text: 'Teknik kararları, sonucunu görebileceğiniz bir dille anlatırız.' },
          { title: 'Büyüyebilen altyapı', text: 'Güncel teknolojiler kullanır, sonradan genişletilebilecek biçimde kurarız.' },
          { title: 'Teslimden sonrası', text: 'Bakım, güncelleme ve yeni özellikler için ulaşılabilir kalırız.' },
        ]} />
      </Section>
      <RelatedProjects title="Neler geliştirdik?" slugs={['rapola-aday-takip-egitim-yonetim-platformu', 'bestjobsgermany-almanya-rehber-ve-topluluk-platformu', 'fileforge-pdf-converter-platformu']} />
      <Section title="Bize ulaşın" tone="sunken" lead={SITE.place}>
        <Rows items={[{ title: 'Telefon', text: SITE.phone }, { title: 'E-posta', text: SITE.email }, { title: 'Çalışma saatleri', text: SITE.hours }]} />
      </Section>
      <Cta title="Tanışalım" text="İhtiyacınızı dinleyelim, birlikte çalışıp çalışamayacağımıza bakalım." />
    </>
  )
}
