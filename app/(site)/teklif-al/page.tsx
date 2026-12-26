import { QuoteForm } from '@/components/site/LeadForm'
import { PageHead } from '@/components/site/PageHead'
import { pageMeta } from '@/lib/seo'
import { SITE, whatsapp } from '@/lib/site'
import styles from '../contact.module.css'

export const metadata = pageMeta({
  title: 'Teklif Al | Web Sitesi ve Özel Yazılım Teklifi — TRMN Digital',
  description: 'Projenizi anlatın, 24 saat içinde değerlendirme ve fiyat teklifi için size dönelim. İlk görüşme ücretsizdir.',
  path: '/teklif-al',
})

export default function QuotePage() {
  return (
    <>
      <PageHead current="Teklif al" title="Projeniz için teklif alın" lead="Birkaç dakikada doldurun. Yalnızca adınız, telefonunuz ve kısa bir açıklama zorunlu." />
      <div className={`container ${styles.layout}`}>
        <section aria-labelledby="proje"><h2 id="proje">Projenizi anlatın</h2><QuoteForm /></section>
        <section aria-labelledby="sonrasi" className={styles.side}>
          <h2 id="sonrasi">Sonra ne olur?</h2>
          <ol className={styles.next}>
            <li>Talebinizi okur, 24 saat içinde sizi ararız.</li>
            <li>Kısa bir görüşmede ihtiyacı netleştiririz. Ücretsizdir ve taahhüt gerektirmez.</li>
            <li>Kapsam, takvim ve fiyatı yazılı olarak göndeririz.</li>
          </ol>
          <h2>Yazmak istemezseniz</h2>
          <div className={styles.channels}>
            <a href={whatsapp('Merhaba, teklif almak istiyorum.')} target="_blank" rel="noopener noreferrer"><strong>WhatsApp</strong><span>Sesli mesaj da bırakabilirsiniz</span></a>
            <a href={SITE.phoneHref}><strong>{SITE.phone}</strong><span>{SITE.hours}</span></a>
          </div>
        </section>
      </div>
    </>
  )
}
