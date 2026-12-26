import Image from 'next/image'
import styles from './Logo.module.css'
import mark from '@/public/logo-mark.png'

export function Logo() {
  return (
    <span className={styles.logo}>
      <Image src={mark} alt="" width={70} height={43} className={styles.mark} />
      <span translate="no">TRMN Digital</span>
    </span>
  )
}
