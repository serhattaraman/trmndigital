import Link from 'next/link'
import { CheckList, Prose, Rows } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { RelatedProjects } from '@/components/site/RelatedProjects'
import { Section } from '@/components/site/Section'
import { pageMeta } from '@/lib/seo'
import { SITE, whatsapp } from '@/lib/site'

export const revalidate = 300

export const metadata = pageMeta({
  title: 'Diyarbakır Web Tasarım | Profesyonel Kurumsal Web Siteleri',
  description: 'Diyarbakır web tasarım ajansı TRMN Digital ile hızlı, modern ve SEO uyumlu web sitelerine sahip olun. İşletmenizi dijital dünyada öne çıkarın.',
  path: '/diyarbakir-web-tasarim',
})

export default function DiyarbakirWebDesignPage() {
  return (
    <>
      <PageHead current="Diyarbakır web tasarım" title="Diyarbakır web tasarım" lead="Diyarbakır’daki işletmelere hazır şablon değil, kendi markasına göre tasarlanan, hızlı ve aramada bulunabilen web siteleri yapıyoruz.">
        <Link href="/teklif-al" className="btn btn-primary">Teklif al</Link>
        <a href={whatsapp('Merhaba, Diyarbakır’daki işletmem için web sitesi yaptırmak istiyorum.')} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp’tan yaz</a>
      </PageHead>
      <Section title="Neden yerel bir ekip?">
        <Prose>
          <p>Ofisimiz {SITE.place}. İsterseniz yüz yüze oturur, işinizi yerinde görürüz; isterseniz bütün süreci uzaktan yürütürüz.</p>
          <p>Yalnızca bir web sitesi yapmıyoruz. İşletmenizin nasıl çalıştığını ve müşterinizin ne aradığını anlayıp siteyi buna göre kuruyoruz. Next.js ve React gibi güncel teknolojilerle geliştiriyor, yayından sonra da bakımını üstleniyoruz.</p>
          <CheckList items={['Google hız ölçütlerine göre geliştirme', 'Telefon öncelikli tasarım', 'Arama motoru uyumlu altyapı', 'Kendinizin güncelleyebileceği yönetim paneli', 'Teknik destek ve bakım']} />
        </Prose>
      </Section>
      <RelatedProjects title="Yaptığımız web siteleri" slugs={['ferhat-cimen-nakliye-web-sitesi', 'firat-efe-kombi-teknik-servis']} />
      <Section title="Kimlere hizmet veriyoruz?" tone="sunken">
        <Rows items={[
          { title: 'Kurumsal firmalar', text: 'Kurumsal kimliği yansıtan, çok sayfalı ve yönetilebilir siteler.' },
          { title: 'Yerel işletmeler', text: '“Diyarbakır’da kombi servisi” gibi bölgesel aramalara göre kurulan sayfalar.' },
          { title: 'E-ticaret', text: 'Diyarbakır’dan Türkiye’ye satış için ürün, ödeme ve sipariş yönetimi.' },
        ]} />
        <p style={{ marginTop: 'var(--s6)' }}>Yazılım mı arıyorsunuz? <Link href="/diyarbakir-ozel-yazilim" className="link">Diyarbakır özel yazılım</Link> sayfasına bakın.</p>
      </Section>
      <Cta title="Diyarbakır’da görüşelim" message="Merhaba, Diyarbakır’dan yazıyorum. Web sitesi için görüşmek istiyorum." />
    </>
  )
}
