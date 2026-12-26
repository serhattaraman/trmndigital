import type { Metadata } from 'next'

export const OG_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: 'TRMN Digital' }

/** Full metadata for one page. `title` is used as written, without a suffix. */
export function pageMeta({ title, description, path, canonical, index = true, image, article }: {
  title: string
  description: string
  path: string
  /** Only when another page is the main address. */
  canonical?: string
  index?: boolean
  image?: string
  article?: { published: string }
}): Metadata {
  const images = image ? [{ url: image }] : [OG_IMAGE]
  // Next.js replaces (does not merge) openGraph objects, so it is complete here.
  const shared = { url: path, title, description, locale: 'tr_TR', siteName: 'TRMN Digital', images }
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonical ?? path },
    openGraph: article ? { ...shared, type: 'article', publishedTime: article.published } : { ...shared, type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: images.map(i => i.url) },
    ...(index ? {} : { robots: { index: false } }),
  }
}
