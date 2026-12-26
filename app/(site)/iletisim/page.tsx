import { ContactForm } from '@/components/site/LeadForm'
import { PageHead } from '@/components/site/PageHead'
import { NOTES } from '@/lib/scenes'
import { pageMeta } from '@/lib/seo'
import { SITE, whatsapp } from '@/lib/site'
import styles from '../contact.module.css'

export const metadata = pageMeta({
  title: 'İletişim | TRMN Digital — Diyarbakır Yazılım Şirketi',
  description: 'TRMN Digital’e telefon, WhatsApp, e-posta veya form ile ulaşın. Bağlar, Diyarbakır. Mesajlara 24 saat içinde dönüş yapıyoruz.',
  path: '/iletisim',
})

export default function ContactPage() {
  return (
    <>
      <PageHead current="İletişim" title="Projenizi konuşalım" lead="Aklınızdakini anlatın, 24 saat içinde size dönelim." scene={{ image: NOTES, alt: 'Klipsli proje notları: ne yapıyoruz, kim kullanacak, ne değişmeli' }} />
      <div className={`container ${styles.layout}`}>
        <section aria-labelledby="mesaj"><h2 id="mesaj">Projenizi anlatın</h2><ContactForm /></section>
        <section aria-labelledby="dogrudan" className={styles.side}>
          <h2 id="dogrudan">Doğrudan ulaşın</h2>
          <address className={styles.channels}>
            <a href={SITE.phoneHref}><strong>{SITE.phone}</strong><span>{SITE.hours}</span></a>
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer"><strong>WhatsApp</strong><span>Genellikle 1–2 saat içinde yanıt</span></a>
            <a href={`mailto:${SITE.email}`}><strong>{SITE.email}</strong><span>24 saat içinde yanıt</span></a>
            <div><strong>{SITE.place}</strong><span>Türkiye’nin her yerine uzaktan hizmet</span></div>
          </address>
        </section>
      </div>
    </>
  )
}
