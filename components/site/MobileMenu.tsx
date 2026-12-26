'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { MAIN_NAV, SERVICE_MENU, whatsapp } from '@/lib/site'
import { Arrow } from './Arrow'
import { Logo } from './Logo'
import styles from './MobileMenu.module.css'

// A native modal <dialog>: focus trap, Escape and an inert page come with it.
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  const close = () => dialog.current?.close()
  const current = (href: string) => (pathname === href ? 'page' as const : undefined)

  // Going back with a swipe changes the page underneath; the menu must not stay.
  useEffect(() => { dialog.current?.close() }, [pathname])
  // From 64rem the menu is hidden by CSS. Left open there (a rotated tablet), a
  // modal dialog would keep the page locked with nothing visible to close.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 64rem)')
    const onChange = () => { if (wide.matches) dialog.current?.close() }
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [])

  return (
    <div className={styles.root}>
      <button type="button" className={styles.icon} aria-label="Menüyü aç" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <Menu size={28} strokeWidth={1.6} aria-hidden />
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-label="Menü">
        <div className={styles.top}>
          <Logo />
          <button type="button" className={styles.icon} aria-label="Menüyü kapat" onClick={close}><X size={26} strokeWidth={1.6} aria-hidden /></button>
        </div>
        <nav className={styles.scroll} aria-label="Mobil menü">
          <ul className={styles.main}>
            {[{ label: 'Projeler', href: '/projeler' }, { label: 'Hizmetler', href: '/hizmetler' }, ...MAIN_NAV, { label: 'Süreç', href: '/surec' }, { label: 'İletişim', href: '/iletisim' }].map(link => (
              <li key={link.href}><Link href={link.href} onClick={close} aria-current={current(link.href)}>{link.label}</Link></li>
            ))}
          </ul>
          {SERVICE_MENU.map(group => (
            <details key={group.title} className={styles.group}>
              <summary>{group.title}</summary>
              <ul>
                {group.links.map(link => (
                  <li key={link.href}><Link href={link.href} onClick={close} aria-current={current(link.href)}>{link.label}</Link></li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
        <div className={styles.bottom}>
          <Link href="/teklif-al" onClick={close} className="btn btn-primary">Projenizi anlatın <Arrow to="out" /></Link>
          <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp</a>
        </div>
      </dialog>
    </div>
  )
}
