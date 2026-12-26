import Link from 'next/link'
import { Arrow } from '@/components/site/Arrow'
import { ThemedImage } from '@/components/site/ThemedImage'
import { HERO } from '@/lib/scenes'
import { HeroLine } from './HeroLine'
import { HeroStage } from './HeroStage'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <HeroStage className={styles.hero}>
      <div className={styles.scene}>
        <ThemedImage
          scene={HERO} first media="(max-width: 59.99rem)" sizes="(max-aspect-ratio: 16/10) 100vw, 88vw"
          alt="Masada, kâğıda karakalemle çizilmiş bir uygulama taslağı; yırtık kenarın öte yanında aynı ekran tablette çalışıyor"
        />
        <HeroLine shape="wide" />
        <HeroLine shape="tall" />
      </div>
      <div className={`container ${styles.content}`}>
        <h1>İşinize özel <br />yazılım</h1>
        <p>Web uygulamaları, yapay zekâ ajanları ve otomasyonlarla günlük işlerinizi kolaylaştırıyoruz.</p>
        <div className={styles.actions}>
          <Link href="/teklif-al" className="btn btn-primary">Projenizi anlatın <Arrow to="out" /></Link>
          <a href="#projeler" className={styles.more}>Projelerimizi görün <Arrow to="down" /></a>
        </div>
      </div>
    </HeroStage>
  )
}
