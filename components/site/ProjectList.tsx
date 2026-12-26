'use client'
import { Suspense, useEffect, useSyncExternalStore } from 'react'
import { useSearchParams } from 'next/navigation'
import { ProjectTile, type TileProject } from './ProjectTile'
import styles from './ProjectList.module.css'

// The chosen category lives in the address (?kategori=…) so it can be shared
// and survives going back. The server always renders the full list.
const PARAM = 'kategori'
const listeners = new Set<() => void>()
function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  return () => { listeners.delete(listener); window.removeEventListener('popstate', listener) }
}
const readCategory = () => new URLSearchParams(window.location.search).get(PARAM) ?? ''
function writeCategory(category: string) {
  const url = new URL(window.location.href)
  if (category) url.searchParams.set(PARAM, category)
  else url.searchParams.delete(PARAM)
  window.history.replaceState(null, '', url)
  listeners.forEach(listener => listener())
}

/** Notices links that change only the query, such as "Projeler" in the menu. */
function AddressWatcher() {
  const params = useSearchParams()
  useEffect(() => { listeners.forEach(listener => listener()) }, [params])
  return null
}

export function ProjectList({ projects }: { projects: TileProject[] }) {
  const requested = useSyncExternalStore(subscribe, readCategory, () => '')
  const categories = [...new Set(projects.map(p => p.category))].sort((a, b) => Number(a === 'Diğer') - Number(b === 'Diğer') || a.localeCompare(b, 'tr'))
  const active = categories.includes(requested) ? requested : ''
  const shown = active ? projects.filter(p => p.category === active) : projects

  return (
    <div className={`container ${styles.wrap}`}>
      <Suspense fallback={null}><AddressWatcher /></Suspense>
      <h2 className={styles.title}>Tüm projeler</h2>
      {categories.length > 1 ? (
        <div className={styles.filters} role="group" aria-label="Kategoriye göre süz">
          {['', ...categories].map(category => (
            <button key={category} type="button" aria-pressed={active === category} onClick={() => writeCategory(category)}>
              {category || 'Tümü'} <span>{category ? projects.filter(p => p.category === category).length : projects.length}</span>
            </button>
          ))}
        </div>
      ) : null}
      <p className="sr-only" role="status">{shown.length} proje gösteriliyor</p>
      <div className={styles.grid}>
        {shown.map(project => <ProjectTile key={project.slug} project={project} />)}
      </div>
    </div>
  )
}
