const TEXT = ['title', 'slug', 'category', 'short_description', 'full_description', 'problem', 'solution', 'result', 'client_name', 'client_company', 'review_title', 'review_text'] as const
const LISTS = ['technologies', 'tags'] as const

export type ImageInput = { url: string; sort_order: number }
export type ProjectInput = { ok: true; project: Record<string, unknown>; images?: ImageInput[] } | { ok: false; error: string }

/** Keeps only known columns of the admin form payload and checks their types. */
export function parseProjectInput(body: unknown): ProjectInput {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return { ok: false, error: 'Geçersiz istek.' }
  const input = body as Record<string, unknown>
  const project: Record<string, unknown> = {}

  for (const key of TEXT) {
    if (!(key in input)) continue
    if (typeof input[key] !== 'string') return { ok: false, error: `Geçersiz alan: ${key}` }
    project[key] = input[key]
  }
  for (const key of LISTS) {
    if (!(key in input)) continue
    const list = input[key]
    if (!Array.isArray(list) || list.some(item => typeof item !== 'string')) return { ok: false, error: `Geçersiz alan: ${key}` }
    project[key] = list
  }
  for (const key of ['sort_order', 'review_rating'] as const) {
    if (!(key in input)) continue
    const value = Number(input[key])
    if (!Number.isInteger(value)) return { ok: false, error: `Geçersiz alan: ${key}` }
    project[key] = value
  }
  if ('featured' in input) project.featured = input.featured === true
  if ('status' in input) {
    if (input.status !== 'draft' && input.status !== 'published') return { ok: false, error: 'Geçersiz yayın durumu.' }
    project.status = input.status
  }
  if ('cover_image' in input) {
    if (input.cover_image !== null && typeof input.cover_image !== 'string') return { ok: false, error: 'Geçersiz kapak görseli.' }
    project.cover_image = input.cover_image
  }
  if (typeof project.slug === 'string' && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) {
    return { ok: false, error: 'Slug yalnızca küçük harf, rakam ve tire içerebilir.' }
  }

  if (!('images' in input)) return { ok: true, project }
  if (!Array.isArray(input.images)) return { ok: false, error: 'Geçersiz görsel listesi.' }
  const images: ImageInput[] = []
  for (const [i, image] of input.images.entries()) {
    const url = (image as { url?: unknown } | null)?.url
    if (typeof url !== 'string' || !url.startsWith('https://')) return { ok: false, error: 'Geçersiz görsel adresi.' }
    images.push({ url, sort_order: i })
  }
  return { ok: true, project, images }
}
