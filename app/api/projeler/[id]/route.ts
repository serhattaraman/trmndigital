import { AdminError, adminRoute, refreshSite } from '@/lib/adminApi'
import { parseProjectInput } from '@/lib/projectInput'

type Context = { params: Promise<{ id: string }> }

export async function PUT(request: Request, { params }: Context) {
  const { id } = await params
  return adminRoute(async db => {
    const input = parseProjectInput(await request.json().catch(() => null))
    if (!input.ok) throw new AdminError(input.error)

    const { error } = await db.from('projects').update(input.project).eq('id', id)
    if (error) throw error
    // Already now: the text is saved even if an image step below fails.
    refreshSite()

    if (input.images) {
      const { data: old, error: readError } = await db.from('project_images').select('id, image_url, alt_text').eq('project_id', id)
      if (readError) throw readError
      // New rows first, old ones after: a failure cannot leave the project without images.
      if (input.images.length) {
        const alt = new Map(old.map(row => [row.image_url, row.alt_text]))
        const { error: insertError } = await db.from('project_images').insert(
          input.images.map(image => ({ project_id: id, image_url: image.url, sort_order: image.sort_order, alt_text: alt.get(image.url) ?? null })),
        )
        if (insertError) throw insertError
      }
      if (old.length) {
        const { error: deleteError } = await db.from('project_images').delete().in('id', old.map(row => row.id))
        if (deleteError) throw deleteError
      }
    }
    refreshSite()
    return { success: true }
  })
}

export async function DELETE(_request: Request, { params }: Context) {
  const { id } = await params
  return adminRoute(async db => {
    // project_images rows go with it (ON DELETE CASCADE).
    const { error } = await db.from('projects').delete().eq('id', id)
    if (error) throw error
    refreshSite()
    return { success: true }
  })
}
