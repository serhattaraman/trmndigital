import Link from 'next/link'
import { Arrow } from './Arrow'
import { HeaderNav } from './HeaderNav'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'
import styles from './Header.module.css'

export function Header() {
  return (
    <header className={`${styles.header} no-print`}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" aria-label="TRMN Digital, ana sayfa" className={styles.home}><Logo /></Link>
        <HeaderNav />
        <div className={styles.tools}>
          <ThemeToggle />
          <span className={styles.rule} aria-hidden />
          <Link href="/iletisim" className={`btn btn-solid ${styles.contact}`}>İletişim <Arrow to="out" /></Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
