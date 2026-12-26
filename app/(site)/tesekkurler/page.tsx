import Link from 'next/link'
import { pageMeta } from '@/lib/seo'
import { whatsapp } from '@/lib/site'
import styles from '../message.module.css'

export const metadata = pageMeta({
  title: 'Teşekkürler! Mesajınız Alındı | TRMN Digital',
  description: 'Mesajınız alındı. 24 saat içinde size döneceğiz.',
  path: '/tesekkurler',
  index: false,
})

export default function ThanksPage() {
  return (
    <div className={`container ${styles.message}`}>
      <h1>Mesajınız bize ulaştı</h1>
      <p>Projenizi inceleyip en geç 24 saat içinde size döneceğiz. Aceleniz varsa WhatsApp’tan yazabilirsiniz.</p>
      <div className="actions">
        <a href={whatsapp('Merhaba, az önce siteden form gönderdim.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary">WhatsApp’tan yaz</a>
        <Link href="/projeler" className="btn btn-secondary">Projelere bak</Link>
      </div>
    </div>
  )
}
