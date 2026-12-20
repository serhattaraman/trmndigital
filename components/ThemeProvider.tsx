'use client'
import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react'

type Theme = 'dark' | 'light'
const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: 'dark', toggle: () => {} })

// The theme lives on <html data-theme>, set before first paint by the inline
// script in app/layout.tsx (no flash, no hidden render). React only mirrors it.
const readTheme = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

// Server HTML always renders the dark variant of theme-dependent markup; React
// swaps to the real value right after hydration without a mismatch error.
const getServerTheme = (): Theme => 'dark'

type ViewTransitionDocument = Document & { startViewTransition?: (cb: () => void) => unknown }

function applyTheme(next: Theme) {
  const root = document.documentElement
  const flip = () => {
    // Suppress every CSS transition for the frame in which the theme flips:
    // otherwise dozens of `transition: all` rules animate colors, shadows and
    // blurs at once and repaint the page for ~0.4s (the mobile freeze).
    root.classList.add('theme-switching')
    root.setAttribute('data-theme', next)
    // Re-enable transitions once a frame has been produced with the new theme.
    // Scheduled here (not by the caller) because with View Transitions this
    // callback runs asynchronously, after the old-state snapshot.
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')))
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as ViewTransitionDocument
  if (!reduceMotion && typeof doc.startViewTransition === 'function') {
    // Cross-fade old/new snapshots on the compositor instead (cheap on GPUs).
    doc.startViewTransition(flip)
  } else {
    flip()
  }
  // Persist off the input's critical path.
  const save = () => { try { localStorage.setItem('theme', next) } catch {} }
  if ('requestIdleCallback' in window) window.requestIdleCallback(save, { timeout: 1000 })
  else setTimeout(save, 0)
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerTheme)

  const toggle = useCallback(() => {
    applyTheme(readTheme() === 'dark' ? 'light' : 'dark')
  }, [])

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
