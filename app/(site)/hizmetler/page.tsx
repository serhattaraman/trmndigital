import Link from 'next/link'
import { Arrow } from '@/components/site/Arrow'
import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { ThemedImage } from '@/components/site/ThemedImage'
import { MAIN_SERVICES } from '@/lib/content/mainServices'
import { service } from '@/lib/scenes'
import { pageMeta } from '@/lib/seo'
import styles from './hizmetler.module.css'

export const metadata = pageMeta({
  title: 'Hizmetler | Özel Yazılım, Yönetim Paneli, Kurumsal Web Sitesi',
  description: 'Özel web yazılımı, yönetim paneli, CRM, iş takip sistemleri, eğitim yönetimi, otomasyon ve kurumsal web sitesi hizmetleri.',
  path: '/hizmetler',
})

const GROUPS = [
  {
    title: 'İşi yürüten yazılımlar',
    links: [
      { href: '/hizmetler/ozel-yazilim', title: 'Özel yazılım', text: 'Sürecinize göre sıfırdan geliştirilen, modüler sistemler.' },
      { href: '/hizmetler/crm-erp', title: 'CRM ve ERP', text: 'Müşteri, teklif, stok ve fatura takibi tek veritabanında.' },
      { href: '/hizmetler/yonetim-paneli', title: 'Yönetim paneli', text: 'Rollere göre ayrılmış ekranlar, güncel veri ve raporlar.' },
      { href: '/is-takip-sistemi', title: 'İş takip sistemi', text: 'Görevleri, personeli ve gecikmeleri Excel’siz izleyin.' },
      { href: '/hizmetler/is-takip-raporlama', title: 'Raporlama', text: 'Performans göstergeleri, grafikler, Excel ve PDF çıktısı.' },
      { href: '/hizmetler/crm-operasyon', title: 'Aday ve operasyon takibi', text: 'Çok adımlı başvuru ve müşteri süreçleri.' },
      { href: '/hizmetler/egitim-yonetim', title: 'Eğitim yönetim sistemi', text: 'Öğrenci, ders, yoklama, sınav ve hakediş.' },
    ],
  },
  {
    title: 'Kendi kendine işleyen adımlar',
    links: [
      { href: '/hizmetler/otomasyon', title: 'İş süreçleri otomasyonu', text: 'Bildirim, onay ve toplu işlemler kendiliğinden ilerler.' },
      { href: '/hizmetler/yapay-zeka', title: 'Yapay zekâ ve ajanlar', text: 'Belge okuma, soru yanıtlama ve taslak hazırlama.' },
      { href: '/hizmetler/api-entegrasyon', title: 'API ve entegrasyon', text: 'Programlar arası güvenli veri aktarımı.' },
      { href: '/hizmetler/form-basvuru', title: 'Form ve başvuru sistemi', text: 'Belge yükleme, durum takibi ve spam koruması.' },
    ],
  },
  {
    title: 'Müşterinin sizi gördüğü yer',
    links: [
      { href: '/kurumsal-web-tasarim', title: 'Kurumsal web tasarım', text: 'Markanıza özel, hızlı ve yönetilebilir web siteleri.' },
      { href: '/kurumsal-web-sitesi', title: 'Küçük işletmeler için web sitesi', text: 'Uygun kapsam, kısa teslim süresi.' },
      { href: '/hizmetler/landing-page', title: 'Landing page', text: 'Reklam trafiği için tek hedefli açılış sayfaları.' },
      { href: '/google-ads', title: 'Google Ads yönetimi', text: 'Anahtar kelime, kampanya, dönüşüm takibi ve rapor.' },
      { href: '/hizmetler/seo-tanitim', title: 'SEO', text: 'Teknik altyapı, yerel SEO ve içerik planı.' },
    ],
  },
  {
    title: 'Yayından sonrası',
    links: [{ href: '/hizmetler/bakim-destek', title: 'Bakım ve teknik destek', text: 'Güncelleme, yedekleme, izleme ve hata giderme.' }],
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHead current="Hizmetler" title="İhtiyacınıza göre kurulan sistemler" lead="Hazır şablon satmıyoruz. Önce işinizi anlıyor, sonra gerekeni geliştiriyoruz." />
      <ol className={styles.main}>
        {MAIN_SERVICES.map((item, i) => (
          <li key={item.scene}>
            <Link href={item.href} className="container">
              <div className={styles.photo}><ThemedImage scene={service(item.scene)} alt={item.alt} first={i === 0} sizes="(max-width: 59.99rem) 100vw, 58vw" /></div>
              <div className={styles.text}>
                <span aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <strong>Ayrıntılar <Arrow to="right" /></strong>
              </div>
            </Link>
          </li>
        ))}
      </ol>
      <section className={styles.all} aria-labelledby="tumu">
        <div className="container">
          <h2 id="tumu">Bütün hizmetler</h2>
          <div className={styles.groups}>
            {GROUPS.map(group => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.links.map(link => <li key={link.href}><Link href={link.href}><strong>{link.title}</strong><span>{link.text}</span></Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta title="Hangisi size uygun, birlikte bakalım" text="İşinizi anlatın, en uygun yolu önerelim. İlk görüşme ücretsizdir." />
    </>
  )
}
