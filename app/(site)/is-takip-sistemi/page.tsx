import Link from 'next/link'
import { Compare, Rows } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { RelatedProjects } from '@/components/site/RelatedProjects'
import { Screen } from '@/components/site/Screen'
import { Section, WideSection } from '@/components/site/Section'
import { TimeCalculator } from '@/components/site/TimeCalculator'
import { RAPOLA } from '@/lib/projects'
import { pageMeta } from '@/lib/seo'
import { whatsapp } from '@/lib/site'

export const revalidate = 300

export const metadata = pageMeta({
  title: 'Excel’i Bırakın, İşinizi Yönetin | İş Takip Sistemi — TRMN Digital',
  description: 'Dağınık Excel dosyalarından kurtulun. İşletmenize özel iş takip, müşteri yönetimi ve raporlama sistemleri.',
  path: '/is-takip-sistemi',
})

export default function JobTrackingPage() {
  return (
    <>
      <PageHead
        current="İş takip sistemi" title="Excel’i bırakın, işi tek panelden yönetin" trail={[{ label: 'Hizmetler', href: '/hizmetler' }]}
        lead="Müşteri takibi, personel yönetimi, raporlama ve hatırlatma. İşletmenize göre kurulan bir iş takip sistemi."
        aside={<Screen src={RAPOLA.activity.url} alt={RAPOLA.activity.alt} eager caption="Rapola’nın kullanıcı işlem raporu" />}
      >
        <a href={whatsapp('Merhaba, iş takip sistemi hakkında bilgi almak istiyorum.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary">WhatsApp’tan bilgi al</a>
        <Link href="/teklif-al" className="btn btn-secondary">Teklif al</Link>
      </PageHead>
      <Section title="İşler kontrolden mi çıkıyor?">
        <Rows items={[
          { title: 'Hangi dosya güncel?', text: 'Excel dosyası kopyalanır, kimin neyi değiştirdiği bilinmez.' },
          { title: 'Bilgi nerede?', text: 'Müşteri notu WhatsApp’ta, ödeme Excel’de, görev kâğıtta durur.' },
          { title: 'Rapor ne zaman hazır?', text: 'Haftalık rapor için aynı veriler her seferinde yeniden derlenir.' },
          { title: 'Bu işle kim ilgileniyor?', text: 'Kimin hangi işte, hangi aşamada olduğu ancak sorarak öğrenilir.' },
        ]} />
      </Section>
      <Section title="Elle yapılan iş kaç saat ediyor?" tone="sunken" lead="Kendi rakamlarınızı girin. Ne kadarının azalacağını işinizi görmeden söylemeyiz."><TimeCalculator /></Section>
      <WideSection title="Ne değişir?">
        <Compare
          before={{ title: 'Eski yöntem', items: ['Karışık Excel dosyaları', 'WhatsApp ve not kâğıtları', 'Veri kaybı riski', 'Elle hazırlanan rapor'] }}
          after={{ title: 'Tek sistem', items: ['Müşteri ve aday geçmişi tek kartta', 'Satış, performans ve finans raporu hazır', 'Geciken iş ve bekleyen ödeme için hatırlatma', 'Rol bazlı erişim ve düzenli yedek'] }}
        />
      </WideSection>
      <RelatedProjects title="Kurduğumuz takip sistemleri" slugs={['rapola-aday-takip-egitim-yonetim-platformu', 'rapola-ogretmen-paneli']} />
      <Cta title="Sisteminizi birlikte planlayalım" message="Merhaba, işletmem için sistem yaptırmak istiyorum. Bilgi alabilir miyim?" />
    </>
  )
}
