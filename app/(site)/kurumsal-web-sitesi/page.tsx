import Link from 'next/link'
import { CheckList, Compare, Packages } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { Section, WideSection } from '@/components/site/Section'
import { pageMeta } from '@/lib/seo'
import { whatsapp } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Kurumsal Web Sitesi Yaptırın | Müşteriler Sizi Google’da Bulsun — TRMN Digital',
  description: 'Küçük ve orta ölçekli işletmeler için profesyonel, mobil uyumlu ve SEO’lu kurumsal web sitesi. WhatsApp entegrasyonlu, hızlı teslim. Ücretsiz teklif alın.',
  path: '/kurumsal-web-sitesi',
})

const ask = (topic: string) => (
  <a href={whatsapp(`Merhaba, ${topic} hakkında bilgi almak istiyorum.`)} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp’tan sor</a>
)

export default function CorporateWebsitePage() {
  return (
    <>
      <PageHead current="Kurumsal web sitesi" title="Müşteriler sizi Google’da bulsun" lead="Küçük ve orta ölçekli işletmeler için uygun bütçeli, hızlı teslim edilen kurumsal web siteleri. 7–14 günde yayında, revizyon hakkı dahil.">
        <a href={whatsapp('Merhaba, kurumsal web sitesi yaptırmak istiyorum. Bilgi alabilir miyim?')} target="_blank" rel="noopener noreferrer" className="btn btn-primary">WhatsApp’tan teklif al</a>
        <Link href="/teklif-al" className="btn btn-secondary">Teklif formu</Link>
      </PageHead>
      <WideSection title="Web sitesi ne değiştirir?">
        <Compare
          before={{ title: 'Site yokken', items: ['Google aramasında rakipleriniz görünür', 'Müşteri sizi yalnızca sosyal medyadan tanır', 'İletişim bilgilerinizi bulmak zordur', 'Her soru için aranmanız gerekir'] }}
          after={{ title: 'Site varken', items: ['Hizmetinizi arayan kişi sizi bulabilir', 'Bilgiler günün her saati erişilebilir', 'Tek dokunuşla WhatsApp’tan yazılır', 'Kurumsal bir ilk izlenim bırakırsınız'] }}
        />
      </WideSection>
      <Section title="Her sitede standart" tone="sunken" lead="Blog, e-ticaret veya rezervasyon gibi özellikler ihtiyaca göre eklenir.">
        <CheckList items={['Ana sayfa ve hakkımızda', 'Hizmetler veya ürünler sayfası', 'Bildirimli iletişim formu', 'WhatsApp düğmesi', 'Google Haritalar', 'Sosyal medya bağlantıları', 'Telefon uyumlu tasarım', 'Temel SEO', 'SSL sertifikası (HTTPS)', 'Google Search Console kaydı']} />
      </Section>
      <WideSection title="Hangisi size uyar?" tone="sunken" lead="Fiyat projeye özeldir. Ücretsiz görüşmede net rakamı veririz.">
        <Packages items={[
          { title: 'Tanıtım sitesi', text: 'Hizmet, konum ve iletişim bilgilerinizi gösteren sade site.', features: ['3–5 sayfa', 'Telefon uyumlu', 'İletişim formu', '7 gün teslim'], action: ask('tanıtım sitesi') },
          { title: 'Kurumsal web sitesi', text: 'Aramada görünmek ve düzenli içerik eklemek isteyenler için.', features: ['5–10 sayfa', 'Gelişmiş SEO', 'Blog ve haberler', 'WhatsApp entegrasyonu', 'Google Analytics', '14 gün teslim'], action: ask('kurumsal web sitesi') },
          { title: 'E-ticaret', text: 'Online satış, ürün yönetimi ve ödeme entegrasyonu.', features: ['Ürün yönetimi', 'Ödeme sistemi', 'Stok takibi', 'Sipariş paneli'], action: ask('e-ticaret sitesi') },
        ]} />
      </WideSection>
      <Cta title="Siteniz için plan çıkaralım" message="Merhaba, işletmem için web sitesi yaptırmak istiyorum. Bilgi alabilir miyim?" />
    </>
  )
}
