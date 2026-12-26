'use client'
import Link from 'next/link'
import styles from './message.module.css'

export default function SiteError({ retry }: { error: Error; retry: () => void }) {
  return (
    <div className={`container ${styles.message}`} role="alert">
      <h1>Bu sayfa şu anda açılamadı</h1>
      <p>Sorun bizde. Birkaç saniye sonra yeniden deneyin; sürerse bize telefon veya WhatsApp’tan ulaşabilirsiniz.</p>
      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={() => retry()}>Tekrar dene</button>
        <Link href="/iletisim" className="btn btn-secondary">İletişim</Link>
      </div>
    </div>
  )
}
