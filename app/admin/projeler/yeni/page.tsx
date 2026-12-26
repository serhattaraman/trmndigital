import { ProjectForm } from '@/components/admin/ProjectForm'
import styles from '@/app/admin/projeler/page.module.css'

export default function YeniProjePage() {
  return (
    <div className={styles.page}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#F1F5F9' }}>Yeni Proje Ekle</h1>
        <p style={{ color: '#94A3B8', marginTop: 4 }}>Siteye yeni bir proje veya portföy öğesi ekleyin.</p>
      </div>
      <ProjectForm />
    </div>
  )
}
