import Link from 'next/link'
import { Packages, Rows } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { RelatedProjects } from '@/components/site/RelatedProjects'
import { Section, WideSection } from '@/components/site/Section'
import { MAIN_SERVICES } from '@/lib/content/mainServices'
import { service } from '@/lib/scenes'
import { pageMeta } from '@/lib/seo'
import { whatsapp } from '@/lib/site'

export const revalidate = 300

const ITEM = MAIN_SERVICES.find(item => item.scene === 'web')!
const PICTURE = { image: service(ITEM.scene), alt: ITEM.alt }

export const metadata = pageMeta({
  title: 'Kurumsal Web Tasarım | Markanızı Dijitalde Güçlendirin — TRMN Digital',
  description: 'Markanızı dijitalde güçlü gösteren kurumsal web siteleri. Mobil uyumlu, hızlı, SEO odaklı ve modern tasarım çözümleri. Profesyonel dijital kimliğinizi birlikte inşa edelim.',
  path: '/kurumsal-web-tasarim',
})

const PACKAGES = [
  { title: 'Başlangıç', text: 'Hizmetlerinizi ve markanızı anlatan sade bir tanıtım sitesi.', features: ['Tek veya az sayfalı yapı', 'Telefon uyumlu tasarım', 'WhatsApp iletişim düğmesi', 'Temel SEO ayarları', 'SSL sertifikası', '7 iş günü teslim'] },
  { title: 'Kurumsal', text: 'Geniş içerikli, aramada bulunabilen tam kapsamlı site.', features: ['Çok sayfalı kurumsal yapı', 'Hakkımızda, hizmetler, SSS, iletişim', 'SEO uyumlu içerik altyapısı', 'Gelişmiş iletişim formları', 'Markanıza özel tasarım', 'Analytics ve Search Console kurulumu'] },
  { title: 'Web ve sistem', text: 'Siteyle birlikte başvuru, teklif veya satış süreci de isteyenler için.', features: ['Tamamen özel arayüz', 'Teklif ve başvuru sistemi', 'İş sürecine özel otomasyon', 'Sohbet asistanı ve talep toplama', 'Dönüşüm ölçümü', 'Öncelikli teknik destek'] },
]

export default function CorporateWebDesignPage() {
  return (
    <>
      <PageHead current="Kurumsal web tasarım" title="Kurumsal web tasarım" scene={PICTURE} lead="Güven veren, hızlı açılan ve telefonda rahat kullanılan web siteleri tasarlıyoruz. Hazır tema kullanmadan, markanıza göre.">
        <Link href="/teklif-al" className="btn btn-primary">Teklif al</Link>
        <a href={whatsapp('Merhaba, kurumsal web tasarım paketleri hakkında bilgi almak istiyorum.')} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Paketleri sor</a>
      </PageHead>
      <RelatedProjects title="Yayındaki işlerimizden" slugs={['firat-efe-kombi-teknik-servis', 'ferhat-cimen-nakliye-web-sitesi']} />
      <Section title="İyi bir kurumsal site ne yapar?" tone="sunken" lead="Web siteniz çoğu müşterinin sizi ilk gördüğü yerdir.">
        <Rows items={[
          { title: 'Güven verir', text: 'Temiz tasarım, doğru bilgi ve gerçek fotoğraflar. Ziyaretçi kiminle çalışacağını anlar.' },
          { title: 'Telefonda çalışır', text: 'Tasarıma küçük ekrandan başlarız; dokunma alanları ve okunabilirlik oradan belirlenir.' },
          { title: 'Hızlı açılır', text: 'Görseller ve kod en aza indirilir. Hız hem ziyaretçiyi hem arama sonucunu etkiler.' },
          { title: 'Aramada bulunur', text: 'Başlık yapısı, meta etiketler ve yapılandırılmış veri ilk günden kurulur.' },
          { title: 'İletişimi kolaylaştırır', text: 'Telefon, WhatsApp ve form her sayfadan bir dokunuş uzaktadır.' },
          { title: 'Sizin yönetiminizdedir', text: 'İçeriği panelden kendiniz güncellersiniz.' },
        ]} />
      </Section>
      <WideSection title="Kapsamlar" tone="sunken" lead="Fiyat projeye göre belirlenir. E-ticaret için ayrıca görüşelim.">
        <Packages items={PACKAGES.map(item => ({ ...item, action: <Link href="/teklif-al" className="btn btn-secondary">Bu kapsam için teklif al</Link> }))} />
      </WideSection>
      <Cta message="Merhaba, kurumsal web tasarım için görüşmek istiyorum." />
    </>
  )
}
