import Image from 'next/image'
import styles from './Screen.module.css'

/** A real product screenshot in a plain frame. */
export function Screen({ src, alt, caption, eager }: { src: string; alt: string; caption?: React.ReactNode; eager?: true }) {
  return (
    <figure className={styles.screen}>
      <div><Image src={src} alt={alt} fill quality={90} sizes="(max-width: 60rem) 100vw, 52vw" preload={eager} /></div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
