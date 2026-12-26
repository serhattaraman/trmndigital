'use client'
import { Moon, Sun } from 'lucide-react'
import styles from './ThemeToggle.module.css'

const theme = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light')

/** Downloads what the other theme will show in this window, so the switch reveals finished pictures. */
function warmUp() {
  const other = theme() === 'dark' ? 'light' : 'dark'
  return Promise.all([...document.querySelectorAll<HTMLImageElement>(`img[data-themed="${other}"]`)].flatMap(img => {
    // The hidden picture has no box; its visible twin is the <picture> beside it.
    const picture = img.parentElement
    const twin = (other === 'light' ? picture?.previousElementSibling : picture?.nextElementSibling)?.querySelector('img')
    const box = twin?.getBoundingClientRect()
    if (!box || !box.width || box.bottom < 0 || box.top > innerHeight) return []
    img.loading = 'eager'
    return [img.decode().catch(() => {})]
  }))
}

function flip() {
  const root = document.documentElement
  const next = theme() === 'dark' ? 'light' : 'dark'
  // Hold every CSS transition for the frame that swaps the tokens, otherwise
  // each button and border fades on its own and phones repaint for ~200 ms.
  root.classList.add('theme-switching')
  root.setAttribute('data-theme', next)
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')))
  try { localStorage.setItem('theme', next) } catch {}
}

// Waits a moment for the pictures, but never long enough to feel stuck.
const toggleTheme = () => void Promise.race([warmUp(), new Promise(done => setTimeout(done, 180))]).then(flip)

// The theme lives on <html data-theme>. CSS picks the icon, so React holds no
// theme state and nothing re-renders when it changes.
export function ThemeToggle() {
  return (
    <button type="button" className={styles.toggle} onPointerEnter={() => void warmUp()} onClick={toggleTheme} aria-label="Açık / koyu temayı değiştir">
      <Moon size={28} strokeWidth={1.5} aria-hidden className={styles.moon} />
      <Sun size={32} strokeWidth={1.4} aria-hidden className={styles.sun} />
    </button>
  )
}
