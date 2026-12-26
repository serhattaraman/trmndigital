import type { MetadataRoute } from 'next'
import { POSTS } from '@/lib/content/posts'
import { SERVICES } from '@/lib/content/services'
import { getProjectsOrNull } from '@/lib/projects'
import { SITE } from '@/lib/site'

export const revalidate = 3600

const PAGES = [
  '', '/hizmetler', '/projeler', '/kurumsal-web-tasarim', '/kurumsal-web-sitesi', '/is-takip-sistemi', '/google-ads',
  '/diyarbakir-web-tasarim', '/diyarbakir-ozel-yazilim', '/hakkimizda', '/hakkimda', '/surec', '/sss', '/blog', '/iletisim', '/teklif-al',
]

// Only canonical, indexable addresses. lastModified is given only where a real
// date exists; Google ignores the field when every page claims "today".
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = (await getProjectsOrNull()) ?? []
  return [
    ...PAGES.map(path => ({ url: SITE.url + path })),
    ...SERVICES.filter(service => !service.canonical).map(service => ({ url: `${SITE.url}/hizmetler/${service.slug}` })),
    ...projects.map(project => ({ url: `${SITE.url}/projeler/${project.slug}`, lastModified: project.updatedAt })),
    ...POSTS.map(post => ({ url: `${SITE.url}/blog/${post.slug}`, lastModified: post.date })),
  ]
}
