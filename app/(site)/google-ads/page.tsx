import Link from 'next/link'
import { CheckList, CrossList, Prose, Rows } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { Section, WideSection } from '@/components/site/Section'
import { MAIN_SERVICES } from '@/lib/content/mainServices'
import { service } from '@/lib/scenes'
import { pageMeta } from '@/lib/seo'
import { whatsapp } from '@/lib/site'
import styles from './ads.module.css'

const ITEM = MAIN_SERVICES.find(item => item.scene === 'ads-seo')!
const PICTURE = { image: service(ITEM.scene), alt: ITEM.alt }

export const metadata = pageMeta({
  title: 'Google Ads Yönetimi | TRMN Digital — Performans Odaklı Reklamcılık',
  description: 'Google Ads bütçenizi doğru hedefe yönlendirin. TRMN Digital ile profesyonel anahtar kelime analizi, dönüşüm takibi ve kampanya yönetimi.',
  path: '/google-ads',
})

const PATH = [
  { title: 'Arama', text: 'Kişi ihtiyacını yazar.', work: 'Anahtar kelime ve rakip analizi' },
  { title: 'Reklam', text: 'Sizin cevabınızı görür.', work: 'Kampanya kurulumu ve reklam metni' },
  { title: 'Sayfa', text: 'Aradığını bulur ya da çıkar.', work: 'Açılış sayfası ve hız' },
  { title: 'İletişim', text: 'Arar, yazar veya form doldurur.', work: 'Dönüşüm takibi ve rapor' },
]

export default function GoogleAdsPage() {
  return (
    <>
      <PageHead current="Google Ads" title="Google Ads yönetimi" scene={PICTURE} lead="Reklamı yayına almak kolay. Doğru kişiye göstermek ve harcanan bütçenin ne getirdiğini bilmek için planlıyoruz.">
        <Link href="/teklif-al" className="btn btn-primary">Ücretsiz analiz iste</Link>
        <a href={whatsapp('Merhaba, Google Ads yönetimi hakkında bilgi almak istiyorum.')} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp’tan sor</a>
      </PageHead>

      <WideSection title="Bir tıklamanın yolu" lead="Reklam bütçesi bu dört adımdan birinde kaybolur. Her adımın kendi işi vardır.">
        <ol className={styles.path}>
          {PATH.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p><p className={styles.work}>{step.work}</p></li>)}
        </ol>
      </WideSection>

      <Section title="Google Ads nedir?" tone="sunken">
        <Prose>
          <p>Google Ads, ürün veya hizmetinizi o anda arayan kişilere ulaşmanızı sağlayan reklam platformudur. Tıklama başına ödeme yaparsınız; doğru yönetildiğinde bütçenin hangi müşteriyi getirdiği ölçülebilir.</p>
          <h3>Kimler için uygun?</h3>
          <CheckList items={['Yeni müşteri bulmak isteyen işletmeler', 'Marka bilinirliğini artırmak isteyen kurumlar', 'Belirli bir hizmeti öne çıkarmak isteyenler', 'Reklam verip sonucunu ölçemeyen firmalar']} />
        </Prose>
      </Section>

      <Section title="Neler yapıyoruz?">
        <Rows items={[
          { title: 'Anahtar kelime analizi', text: 'Müşteri getirme ihtimali yüksek aramaları seçer, bütçeyi tüketen ilgisiz kelimeleri dışarıda bırakırız.' },
          { title: 'Rakip analizi', text: 'Aynı aramalarda kimlerin, hangi mesajla göründüğünü inceleriz.' },
          { title: 'Kampanya kurulumu', text: 'Arama ağı, görüntülü reklam ve yeniden pazarlama kampanyalarını kurarız.' },
          { title: 'Reklam metni', text: 'Aranan şeye doğrudan cevap veren, markanızın dilini taşıyan metinler yazarız.' },
          { title: 'Dönüşüm takibi', text: 'Yalnızca tıklamayı değil; aramayı, WhatsApp’a geçişi ve form başvurusunu ölçeriz.' },
          { title: 'Raporlama', text: 'Harcamayı ve sonucu düzenli paylaşır, kampanyayı veriye göre güncelleriz.' },
        ]} />
      </Section>

      <Section title="Söz vermediklerimiz" tone="sunken" lead="Reklamda sonuç; bütçeye, rekabete ve teklifinize bağlıdır.">
        <CrossList items={['Belirli sayıda müşteri garantisi', 'Her zaman birinci sıra', 'Hesabı incelemeden verilen başarı oranı']} />
      </Section>
      <Cta title="Hesabınıza birlikte bakalım" text="Mevcut kampanyanızı ya da ilk reklam fikrinizi anlatın, nereden başlanacağını söyleyelim." message="Merhaba, Google Ads hesabım için analiz istiyorum." />
    </>
  )
}
