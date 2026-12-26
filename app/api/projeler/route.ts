import { AdminError, adminRoute, refreshSite } from '@/lib/adminApi'
import { parseProjectInput } from '@/lib/projectInput'

export async function POST(request: Request) {
  return adminRoute(async db => {
    const input = parseProjectInput(await request.json().catch(() => null))
    if (!input.ok) throw new AdminError(input.error)

    const { data: project, error } = await db.from('projects').insert([input.project]).select().single()
    if (error) throw error

    if (input.images?.length) {
      const { error: imageError } = await db.from('project_images')
        .insert(input.images.map(image => ({ project_id: project.id, image_url: image.url, sort_order: image.sort_order })))
      if (imageError) {
        // Otherwise a retry would fail on the slug of this half-created project.
        await db.from('projects').delete().eq('id', project.id)
        throw imageError
      }
    }
    refreshSite()
    return project
  })
}
