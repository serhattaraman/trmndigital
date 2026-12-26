import { ContactDock } from '@/components/site/ContactDock'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { JsonLd } from '@/components/site/JsonLd'
import { SITE } from '@/lib/site'

const BUSINESS = {
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  description: 'Diyarbakır merkezli özel yazılım geliştirme, yönetim paneli, CRM ve kurumsal web tasarımı şirketi.',
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  image: `${SITE.url}/og-image.png`,
  telephone: '+90-538-471-46-74',
  email: SITE.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Bağlar', addressRegion: 'Diyarbakır', addressCountry: 'TR' },
  geo: { '@type': 'GeoCoordinates', latitude: 37.9144, longitude: 40.2306 },
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
  areaServed: ['Diyarbakır', 'Türkiye'],
  priceRange: '₺₺₺',
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#icerik" className="skip-link">İçeriğe geç</a>
      <Header />
      <main id="icerik" tabIndex={-1} style={{ outline: 'none' }}>{children}</main>
      <Footer />
      <ContactDock />
      <JsonLd data={BUSINESS} />
    </>
  )
}
