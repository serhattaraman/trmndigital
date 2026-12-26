import { ProjectForm } from '@/components/admin/ProjectForm'
import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { isAdmin } from '@/lib/admin'
import styles from '@/app/admin/projeler/page.module.css'

export default async function EditProjectPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isAdmin(user)) redirect('/admin/login')

  const { data: project } = await supabase
    .from('projects')
    .select('*, project_images(*)')
    .eq('id', params.id)
    .single()

  if (!project) return notFound()

  // Görselleri sort_order'a göre sıralayalım
  if (project.project_images) {
    project.project_images.sort((a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order)
  }

  return (
    <div className={styles.page}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#F1F5F9' }}>Projeyi Düzenle</h1>
        <p style={{ color: '#94A3B8', marginTop: 4 }}>{project.title} projesini düzenliyorsunuz.</p>
      </div>
      <ProjectForm initialData={project} />
    </div>
  )
}
