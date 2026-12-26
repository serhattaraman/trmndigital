'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ProjectImage } from '@/lib/projects'
import styles from './Gallery.module.css'

type Props = {
  /** Images shown on the page. */
  images: ProjectImage[]
  /** Every image of the project, in the order the viewer steps through them. */
  all: ProjectImage[]
  /** Index of images[0] within `all`. */
  offset: number
  large?: true
}

export function Gallery({ images, all, offset, large }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : all[index]
  const open = (i: number) => { setIndex(i); dialog.current?.showModal() }
  const step = (by: number) => setIndex(i => (i === null ? i : (i + by + all.length) % all.length))
  if (images.length === 0) return null

  return (
    <>
      <div className={large ? styles.large : styles.grid}>
        {images.map((image, i) => (
          <button key={image.url} type="button" onClick={() => open(offset + i)} aria-label={`Büyüt: ${image.alt}`}>
            <Image src={image.url} alt="" fill preload={large} sizes={large ? '(max-width: 60rem) 100vw, 48rem' : '(max-width: 60rem) 50vw, 28rem'} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog} className={styles.viewer} aria-label="Ekran görüntüleri" onClose={() => setIndex(null)}
        onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      >
        {current ? (
          <>
            <div className={styles.stage}><Image key={current.url} src={current.url} alt={current.alt} fill sizes="100vw" /></div>
            <div className={styles.bar}>
              <p aria-live="polite">{(index ?? 0) + 1} / {all.length}</p>
              {all.length > 1 ? (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label="Önceki"><ChevronLeft size={26} aria-hidden /></button>
                  <button type="button" onClick={() => step(1)} aria-label="Sonraki"><ChevronRight size={26} aria-hidden /></button>
                </>
              ) : null}
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Kapat"><X size={26} aria-hidden /></button>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  )
}
