'use client'
import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { MessageCircle, MessageSquareText } from 'lucide-react'
import { whatsapp } from '@/lib/site'
import styles from './ContactDock.module.css'

// An old tab after a new release may ask for a file that is gone.
function Unavailable() {
  return <p className={styles.loading} role="status">Asistan açılamadı. Sayfayı yenileyin veya WhatsApp’tan yazın.</p>
}

// Downloaded when the visitor first opens it, not on every page.
const Assistant = dynamic<{ onClose: () => void }>(() => import('./Assistant').then(m => m.Assistant, () => Unavailable), {
  ssr: false,
  loading: () => <p className={styles.loading} role="status">Açılıyor…</p>,
})

// These pages list every contact channel; on phones the dock would cover the form.
const FORM_PAGES = ['/iletisim', '/teklif-al']

export function ContactDock() {
  const pathname = usePathname()
  const onForm = FORM_PAGES.includes(pathname)
  const dock = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  // The opening screen of a page stays clear; the dock joins after a scroll.
  useEffect(() => {
    const el = dock.current
    const update = () => el?.toggleAttribute('data-away', scrollY < 200)
    update()
    addEventListener('scroll', update, { passive: true })
    return () => { removeEventListener('scroll', update) }
  }, [pathname])
  const close = () => { setOpen(false); trigger.current?.focus() }

  return (
    <aside ref={dock} className={`${styles.dock} ${onForm ? styles.wideOnly : ''} no-print`} aria-label="Hızlı iletişim">
      {open ? <Assistant onClose={close} /> : null}
      <button ref={trigger} type="button" className={styles.button} aria-expanded={open} aria-label="Proje asistanı" onClick={() => setOpen(v => !v)}>
        <MessageSquareText size={22} aria-hidden />
      </button>
      <a className={`${styles.button} ${styles.whatsapp}`} href={whatsapp('Merhaba, işletmem için bir sistem yaptırmak istiyorum. Bilgi alabilir miyim?')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp’tan yazın">
        <MessageCircle size={22} aria-hidden />
      </a>
    </aside>
  )
}
