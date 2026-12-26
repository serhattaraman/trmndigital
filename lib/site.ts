// Company facts used across the site. Change them here only.
export const SITE = {
  name: 'TRMN Digital',
  url: 'https://trmndigital.com',
  phone: '+90 538 471 46 74',
  phoneHref: 'tel:+905384714674',
  email: 'info@trmndigital.com',
  hours: 'Hafta içi 09.00–18.00',
  place: 'Bağlar, Diyarbakır',
} as const

export function whatsapp(text = 'Merhaba, bir proje hakkında görüşmek istiyorum.') {
  return `https://wa.me/905384714674?text=${encodeURIComponent(text)}`
}

export type NavLink = { label: string; href: string; note?: string }

export const SERVICE_MENU: { title: string; links: NavLink[] }[] = [
  {
    title: 'Yazılım',
    links: [
      { label: 'Özel yazılım', href: '/hizmetler/ozel-yazilim', note: 'Sürecinize göre yazılan sistemler' },
      { label: 'Yapay zekâ ve ajanlar', href: '/hizmetler/yapay-zeka', note: 'Okuyan, yanıtlayan, hazırlayan yardımcılar' },
      { label: 'CRM ve ERP', href: '/hizmetler/crm-erp', note: 'Müşteri, teklif, stok ve finans' },
      { label: 'İş takip ve raporlama', href: '/is-takip-sistemi', note: 'Excel yerine tek panel' },
      { label: 'İş süreçleri otomasyonu', href: '/hizmetler/otomasyon', note: 'Tekrarlayan işleri sisteme devretmek' },
      { label: 'API ve entegrasyon', href: '/hizmetler/api-entegrasyon', note: 'Programlarınızı birbirine bağlamak' },
      { label: 'Eğitim yönetim sistemi', href: '/hizmetler/egitim-yonetim', note: 'Ders, yoklama, sınav' },
    ],
  },
  {
    title: 'Web ve reklam',
    links: [
      { label: 'Kurumsal web tasarım', href: '/kurumsal-web-tasarim', note: 'Markanıza özel web sitesi' },
      { label: 'Google Ads yönetimi', href: '/google-ads', note: 'Kampanya, dönüşüm, rapor' },
      { label: 'SEO', href: '/hizmetler/seo-tanitim', note: 'Teknik altyapı ve içerik' },
      { label: 'Bakım ve destek', href: '/hizmetler/bakim-destek', note: 'Güncelleme, yedek, izleme' },
    ],
  },
]

/** The header, after "Projeler" and the services menu. */
export const MAIN_NAV: NavLink[] = [
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'Blog', href: '/blog' },
]
