import Link from 'next/link'
import { SITE, whatsapp, type NavLink } from '@/lib/site'
import { Logo } from './Logo'
import styles from './Footer.module.css'

const COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: 'Hizmetler',
    links: [
      { label: 'Özel yazılım', href: '/hizmetler/ozel-yazilim' },
      { label: 'Yapay zekâ ve ajanlar', href: '/hizmetler/yapay-zeka' },
      { label: 'Süreç otomasyonu', href: '/hizmetler/otomasyon' },
      { label: 'API ve entegrasyon', href: '/hizmetler/api-entegrasyon' },
      { label: 'CRM ve ERP', href: '/hizmetler/crm-erp' },
      { label: 'İş takip sistemi', href: '/is-takip-sistemi' },
      { label: 'Kurumsal web tasarım', href: '/kurumsal-web-tasarim' },
      { label: 'Google Ads yönetimi', href: '/google-ads' },
    ],
  },
  {
    title: 'Şirket',
    links: [
      { label: 'Hakkımızda', href: '/hakkimizda' },
      { label: 'Projeler', href: '/projeler' },
      { label: 'Çalışma süreci', href: '/surec' },
      { label: 'Sık sorulan sorular', href: '/sss' },
      { label: 'Blog', href: '/blog' },
      { label: 'İletişim', href: '/iletisim' },
    ],
  },
  {
    title: 'Diyarbakır',
    links: [
      { label: 'Diyarbakır web tasarım', href: '/diyarbakir-web-tasarim' },
      { label: 'Diyarbakır özel yazılım', href: '/diyarbakir-ozel-yazilim' },
      { label: 'Kurumsal web sitesi', href: '/kurumsal-web-sitesi' },
    ],
  },
]

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <Logo />
          <address className={styles.contact}>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp’tan yazın</a>
            <span>{SITE.place}</span>
            <span>{SITE.hours}</span>
          </address>
        </div>
        {COLUMNS.map(column => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className={styles.title}>{column.title}</h2>
            <ul>{column.links.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className={`container ${styles.legal}`}>
        <p>© 2024–2026 TRMN Digital</p>
        <Link href="/gizlilik-politikasi">Gizlilik politikası</Link>
        <Link href="/kvkk">KVKK ve çerezler</Link>
      </div>
    </footer>
  )
}
