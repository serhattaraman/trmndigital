'use client'
import { useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MAIN_NAV, SERVICE_MENU } from '@/lib/site'
import styles from './Header.module.css'

const SERVICE_PATHS = new Set(SERVICE_MENU.flatMap(group => group.links.map(link => link.href)))

export function HeaderNav() {
  const pathname = usePathname()
  const [openOn, setOpenOn] = useState<string | null>(null)
  // Tied to the path it was opened on, so navigating closes it without an effect.
  const open = openOn === pathname
  const group = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const pointer = useRef('')
  const show = () => setOpenOn(pathname)
  const hide = () => setOpenOn(null)
  const current = (href: string) => (pathname === href ? 'page' as const : undefined)

  // On the document: a panel opened by hovering has no focus inside it, and
  // Safari on iPad does not move focus on a tap. A layout effect, because a
  // plain one attaches after the panel is painted and misses a quick Escape.
  useLayoutEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => { if (!group.current?.contains(e.target as Node)) setOpenOn(null) }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (group.current?.contains(document.activeElement)) trigger.current?.focus()
      setOpenOn(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <nav className={styles.nav} aria-label="Ana menü">
      <Link href="/projeler" className={styles.item} aria-current={current('/projeler')} data-active={pathname.startsWith('/projeler/')}>Projeler</Link>
      <div
        ref={group}
        className={styles.group}
        onPointerEnter={e => { if (e.pointerType === 'mouse') show() }}
        onPointerLeave={e => { if (e.pointerType === 'mouse') hide() }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) hide() }}
      >
        <button
          ref={trigger}
          type="button"
          className={styles.item}
          aria-expanded={open}
          aria-controls="hizmet-menusu"
          data-active={pathname.startsWith('/hizmetler') || SERVICE_PATHS.has(pathname)}
          onPointerDown={e => { pointer.current = e.pointerType }}
          // A mouse already opened the panel by hovering; a click must not close it again.
          onClick={e => { if (open && (e.detail === 0 || pointer.current !== 'mouse')) hide(); else show() }}
        >
          Hizmetler
        </button>
        <div id="hizmet-menusu" className={styles.panel} hidden={!open}>
          {SERVICE_MENU.map(group => (
            <div key={group.title}>
              <p className={styles.panelTitle}>{group.title}</p>
              <ul>
                {group.links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.panelLink} aria-current={current(link.href)} onClick={hide}>
                      {link.label}<span>{link.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className={styles.panelAll}><Link href="/hizmetler" className="link" onClick={hide}>Tüm hizmetler</Link><Link href="/surec" className="link" onClick={hide}>Nasıl çalışıyoruz?</Link></p>
        </div>
      </div>
      {MAIN_NAV.map(link => (
        <Link key={link.href} href={link.href} className={styles.item} aria-current={current(link.href)} data-active={pathname.startsWith(`${link.href}/`)}>{link.label}</Link>
      ))}
    </nav>
  )
}
