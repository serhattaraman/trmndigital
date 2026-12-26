import { Faq, FaqJsonLd } from '@/components/site/Blocks'
import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { Section } from '@/components/site/Section'
import { FAQ } from '@/lib/content/faq'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Sık Sorulan Sorular | Web Yazılım & Özel Geliştirme',
  description: 'Özel yazılım, web sitesi fiyatları, teslimat süresi, yönetim paneli, SEO ve daha fazlası hakkında en çok sorulan sorular ve detaylı yanıtları.',
  path: '/sss',
})

export default function FaqPage() {
  return (
    <>
      <PageHead current="Sık sorulan sorular" title="Sık sorulan sorular" lead="Süre, fiyat, teknik altyapı ve destek hakkında en çok sorulanlar." />
      {FAQ.map((group, i) => <Section key={group.title} title={group.title} tone={i % 2 ? 'sunken' : 'plain'}><Faq items={group.items} /></Section>)}
      <Cta title="Sorunuz burada yok mu?" text="Yazın, projenize özel yanıtlayalım." message="Merhaba, bir sorum var:" />
      <FaqJsonLd items={FAQ.flatMap(group => group.items)} />
    </>
  )
}
