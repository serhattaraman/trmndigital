import 'server-only'
import { cache } from 'react'
import { createClient } from '@supabase/supabase-js'
import { splitTitle } from './richText'

export type ProjectImage = { url: string; alt: string }
export type Project = {
  slug: string
  title: string
  summary: string
  category: string
  technologies: string[]
  cover: string | null
  featured: boolean
  updatedAt: string
}
export type ProjectDetail = Project & {
  description: string | null
  problem: string | null
  solution: string | null
  result: string | null
  images: ProjectImage[]
  review: { text: string; name: string | null; company: string | null } | null
}

// Public, cookie-less client: these pages show the same data to everyone, so
// they can be prerendered (ISR). Row access is still decided by Supabase RLS.
function publicClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

const STORAGE = 'https://zmcjfiessliqbewgtfhw.supabase.co/storage/v1/object/public/project-images/projects/'

// Screens on which named students or teachers appear next to performance data
// (KVKK). They stay in the database but are never rendered by the site.
const PRIVATE_SCREENS = new Set([
  'q0fqjblbww_1776822585230.png', // teacher panel home: "Riskli Öğrenciler"
  '3j3odncg2xc_1776822590886.png', // risk analysis list
  'ik4il519k0k_1776822084955.png', // teacher success ranking
])
const isPublic = (url: string) => !PRIVATE_SCREENS.has(url.slice(url.lastIndexOf('/') + 1))

const LIST_COLUMNS = 'slug,title,short_description,category,technologies,cover_image,featured,updated_at'

/* eslint-disable @typescript-eslint/no-explicit-any -- untyped database rows are narrowed here, once */
function toProject(row: any): Project {
  return {
    slug: row.slug,
    title: row.title,
    summary: row.short_description ?? '',
    category: row.category ?? 'Diğer',
    technologies: row.technologies ?? [],
    cover: row.cover_image && isPublic(row.cover_image) ? row.cover_image : null,
    featured: Boolean(row.featured),
    updatedAt: row.updated_at,
  }
}

function toDetail(row: any): ProjectDetail {
  const urls = new Map<string, string | null>()
  if (row.cover_image) urls.set(row.cover_image, null)
  for (const image of [...(row.project_images ?? [])].sort((a: any, b: any) => a.sort_order - b.sort_order)) {
    urls.set(image.image_url, image.alt_text)
  }
  // The page opens with the same screen the visitor clicked on.
  const first = THUMBNAILS[row.slug]
  const ordered = [...urls].sort(([a], [b]) => Number(b === first) - Number(a === first))
  return {
    ...toProject(row),
    description: row.full_description || null,
    problem: row.problem || null,
    solution: row.solution || null,
    result: row.result || null,
    images: ordered.filter(([url]) => isPublic(url)).map(([url, alt], i) => ({ url, alt: alt || `${row.title}, ekran görüntüsü ${i + 1}` })),
    review: row.review_text
      ? { text: row.review_text, name: row.client_name || null, company: row.client_company || null }
      : null,
  }
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Throws when Supabase is unreachable. During ISR that keeps the last good page. */
export const getProjects = cache(async (): Promise<Project[]> => {
  const { data, error } = await publicClient()
    .from('projects')
    .select(LIST_COLUMNS)
    .eq('status', 'published')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
  if (error) throw new Error(`projects: ${error.code || 'unreachable'}`)
  return data.map(toProject)
})

/**
 * null only while building: an unreachable database must not fail a deployment,
 * and the page refreshes itself once the database is back. At runtime the error
 * is thrown so that Next.js keeps serving the last good version of the page.
 */
export async function getProjectsOrNull(): Promise<Project[] | null> {
  try {
    return await getProjects()
  } catch (error) {
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error
    console.warn('[projects] unavailable during build')
    return null
  }
}

/** For pages where projects are an extra section: without a database they show without it. */
export async function getProjectsIfAvailable(): Promise<Project[]> {
  try {
    return await getProjects()
  } catch {
    console.warn('[projects] unavailable, section left out')
    return []
  }
}

export const getProject = cache(async (slug: string): Promise<ProjectDetail | null> => {
  const { data, error } = await publicClient()
    .from('projects')
    .select('*, project_images(*)')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()
  if (error) throw new Error(`project: ${error.code || 'unreachable'}`)
  return data ? toDetail(data) : null
})

// Rapola's cover is its login screen; these show the product itself.
export const RAPOLA = {
  slug: 'rapola-aday-takip-egitim-yonetim-platformu',
  trends: { url: `${STORAGE}6xe23sc4fxm_1776822077756.png`, alt: 'Rapola: başvuru trendi ve aday durum dağılımı grafikleri' },
  sources: { url: `${STORAGE}wox9vd6ap6_1776822092048.png`, alt: 'Rapola: başvuruların kaynaklara göre dağılımını gösteren reklam raporu' },
  activity: { url: `${STORAGE}jjzszputsfp_1776822092969.png`, alt: 'Rapola: işlem sayısı ve süreç sürelerini gösteren kullanıcı raporu' },
} as const

// Used instead of the cover where the cover says little, is private, or is a
// large block of colour that fights the site's two stones.
const THUMBNAILS: Record<string, string> = {
  [RAPOLA.slug]: RAPOLA.activity.url,
  'rapola-ogretmen-paneli': `${STORAGE}v1pwxolcgc_1776822592189.png`,
  'eduplatform-online-e-itim-ve-renci-y-netim-sistemi': `${STORAGE}me7sa6e7y3r_1776817353679.png`,
  'toplu-sifre-olusturucu-otomasyon-paneli': `${STORAGE}bp99gvuocss_1776824399212.png`,
}

/** Image used when a project is shown as a thumbnail. */
export const thumbnail = (project: Project): string | null => THUMBNAILS[project.slug] ?? project.cover

/** The plain subset the project tiles need, safe to pass to client components. */
export function toTile(project: Project) {
  const { slug, title, summary, category, technologies } = project
  return { slug, title, summary, category, technologies, image: thumbnail(project) }
}

export function toShowcase(project: Project) {
  return { slug: project.slug, name: splitTitle(project.title).name, summary: project.summary, image: thumbnail(project) }
}
