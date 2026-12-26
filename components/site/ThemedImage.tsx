export type Photo = {
  /** File name in /public/gorsel without theme and width. */
  name: string
  width: number
  height: number
  /** Widths that exist as AVIF, small to large. The last one also exists as WebP. */
  widths: number[]
}
export type Scene = Photo & {
  /** A composition of its own for narrow screens. */
  mobile?: Photo
}

const base = (photo: Photo, theme: string) => `/gorsel/${photo.name}-${theme}`
const srcSet = (photo: Photo, theme: string) => photo.widths.map(w => `${base(photo, theme)}-${w}.avif ${w}w`).join(', ')
const fallback = (photo: Photo, theme: string) => `${base(photo, theme)}.webp`

export const MOBILE = '(max-width: 47.99rem)'

/**
 * One photograph, two rooms. Both are in the HTML, and `loading="lazy"` keeps
 * the one that CSS hides from being downloaded. That is why an image at the top
 * of a page uses `first` (a high fetch priority) and never `loading="eager"`.
 *
 * The files are encoded ahead of time (tools/studio/publish.cjs) instead of by
 * next/image: hundreds of photographs would each cost the server a slow AVIF
 * encode for the first visitor after every deployment.
 */
export function ThemedImage({ scene, alt, sizes, mobileSizes = '100vw', media = MOBILE, className, first }: {
  scene: Scene; alt: string; sizes: string; mobileSizes?: string; media?: string; className?: string; first?: boolean
}) {
  const { mobile } = scene
  return (['dark', 'light'] as const).map(theme => (
    <picture key={theme} className={theme === 'dark' ? 'only-dark' : 'only-light'}>
      {mobile ? <source media={media} type="image/avif" srcSet={srcSet(mobile, theme)} sizes={mobileSizes} width={mobile.width} height={mobile.height} /> : null}
      {mobile ? <source media={media} srcSet={fallback(mobile, theme)} width={mobile.width} height={mobile.height} /> : null}
      <source type="image/avif" srcSet={srcSet(scene, theme)} sizes={sizes} />
      <img src={fallback(scene, theme)} alt={alt} width={scene.width} height={scene.height} loading="lazy" decoding="async" fetchPriority={first ? 'high' : undefined} className={className} data-themed={theme} />
    </picture>
  ))
}
