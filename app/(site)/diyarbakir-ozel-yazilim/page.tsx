import Link from 'next/link'
import { CheckList, Rows } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { RelatedProjects } from '@/components/site/RelatedProjects'
import { Screen } from '@/components/site/Screen'
import { Section } from '@/components/site/Section'
import { RAPOLA } from '@/lib/projects'
import { pageMeta } from '@/lib/seo'
import { SITE, whatsapp } from '@/lib/site'

export const revalidate = 300

export const metadata = pageMeta({
  title: 'Diyarbakır Özel Yazılım | İşletmenize Özel Yazılım Çözümleri',
  description: 'Diyarbakır özel yazılım şirketi TRMN Digital; CRM, ERP, yönetim panelleri ve süreç otomasyonları geliştirir. İşletmenizin verimliliğini artırın.',
  path: '/diyarbakir-ozel-yazilim',
})

export default function DiyarbakirSoftwarePage() {
  return (
    <>
      <PageHead
        current="Diyarbakır özel yazılım" title="Diyarbakır özel yazılım geliştirme"
        lead="Karmaşık iş süreçlerini sadeleştiren, işletmenize özel yazılımlar geliştiriyoruz. CRM, ERP, iş takip ve raporlama."
        aside={<Screen src={RAPOLA.trends.url} alt={RAPOLA.trends.alt} eager caption="Geliştirdiğimiz Rapola platformundan bir ekran" />}
      >
        <Link href="/teklif-al" className="btn btn-primary">Ücretsiz analiz iste</Link>
        <a href={whatsapp('Merhaba, Diyarbakır’daki işletmem için yazılım yaptırmak istiyorum.')} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Projenizi anlatın</a>
      </PageHead>
      <Section title="Diyarbakır’da yazılım ortağınız" lead={`Ofisimiz ${SITE.place}. İşletmenize gelip süreci yerinde görebiliriz.`}>
        <p style={{ marginBottom: 'var(--s6)', maxWidth: 'var(--measure)', fontSize: 'var(--text-lg)' }}>İşletme büyüdükçe hazır paket yazılımlar yetersiz kalmaya başlar. Diyarbakır’daki firmalara, günlük operasyon yükünü azaltan ve sonradan genişletilebilen sistemler kuruyoruz.</p>
        <CheckList items={['Müşteri ve aday takip sistemleri (CRM)', 'Personel ve iş akışı yönetimi', 'Finans ve stok takibi', 'Raporlama ekranları', 'SMS ve ödeme gibi servis entegrasyonları']} />
      </Section>
      <RelatedProjects slugs={['rapola-aday-takip-egitim-yonetim-platformu', 'eduplatform-online-e-itim-ve-renci-y-netim-sistemi']} />
      <Section title="Teknik yaklaşımımız" tone="sunken">
        <Rows items={[
          { title: 'Güncel teknoloji', text: 'React, Next.js, PostgreSQL ve ASP.NET ile geliştirme.' },
          { title: 'Güvenli erişim', text: 'Rol bazlı yetkilendirme, şifreli bağlantı ve düzenli yedek.' },
          { title: 'Büyüyebilen yapı', text: 'Yeni modülün eskisini bozmadan eklenebildiği modüler kod.' },
        ]} />
        <p style={{ marginTop: 'var(--s6)' }}>Web sitesi için <Link href="/diyarbakir-web-tasarim" className="link">Diyarbakır web tasarım</Link> sayfasına bakın.</p>
      </Section>
      <Cta title="Diyarbakır’da görüşelim" message="Merhaba, Diyarbakır’dan yazıyorum. Özel yazılım için görüşmek istiyorum." />
    </>
  )
}
