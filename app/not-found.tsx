import type { Metadata } from 'next'
import Link from 'next/link'
import SiteLayout from './(site)/layout'
import styles from './(site)/message.module.css'

export const metadata: Metadata = { title: { absolute: 'Sayfa bulunamadı | TRMN Digital' } }

export default function NotFound() {
  return (
    <SiteLayout>
      <div className={`container ${styles.message}`}>
        <h1>Bu sayfa bulunamadı</h1>
        <p>Adres değişmiş ya da yanlış yazılmış olabilir. Buradan devam edebilirsiniz.</p>
        <div className="actions">
          <Link href="/" className="btn btn-primary">Ana sayfa</Link>
          <Link href="/hizmetler" className="btn btn-secondary">Hizmetler</Link>
          <Link href="/projeler" className="btn btn-secondary">Projeler</Link>
        </div>
      </div>
    </SiteLayout>
  )
}
