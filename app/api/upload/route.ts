import { randomUUID } from 'node:crypto'
import { AdminError, adminRoute } from '@/lib/adminApi'
import { detectImage } from '@/lib/imageType'

const MAX_BYTES = 10 * 1024 * 1024
const BUCKET = 'project-images'

export async function POST(request: Request) {
  return adminRoute(async db => {
    const file = (await request.formData().catch(() => null))?.get('file')
    if (!(file instanceof File)) throw new AdminError('Dosya bulunamadı')
    if (file.size > MAX_BYTES) throw new AdminError('Görsel en fazla 10 MB olabilir.', 413)

    const bytes = new Uint8Array(await file.arrayBuffer())
    const type = detectImage(bytes)
    if (!type) throw new AdminError('Yalnızca PNG, JPG, WEBP, GIF veya AVIF yükleyebilirsiniz.', 415)

    const path = `projects/${randomUUID()}.${type.ext}`
    const { error } = await db.storage.from(BUCKET).upload(path, bytes, { contentType: type.mime })
    if (error) throw error
    return { url: db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl }
  })
}
