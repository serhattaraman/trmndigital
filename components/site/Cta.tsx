import Link from 'next/link'
import { NOTES } from '@/lib/scenes'
import { SITE, whatsapp } from '@/lib/site'
import { Arrow } from './Arrow'
import { ThemedImage } from './ThemedImage'
import styles from './Cta.module.css'

export function Cta({ title = 'Projenizi konuşalım', text = 'İlk görüşme ücretsizdir. 24 saat içinde size döneriz.', message }: { title?: string; text?: string; message?: string }) {
  return (
    <section className={`${styles.cta} no-print`}>
      <div className={styles.photo}><ThemedImage scene={NOTES} alt="" sizes="(max-width: 59.99rem) 100vw, 50vw" /></div>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="actions">
            <Link href="/teklif-al" className="btn btn-primary">Projenizi anlatın <Arrow to="out" /></Link>
            <a href={whatsapp(message)} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp’tan yazın</a>
          </div>
          <a href={SITE.phoneHref} className={styles.phone}>{SITE.phone}</a>
        </div>
      </div>
    </section>
  )
}
