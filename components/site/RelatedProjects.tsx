import { getProjectsIfAvailable, toTile } from '@/lib/projects'
import { ProjectTile } from './ProjectTile'
import { WideSection } from './Section'
import styles from './RelatedProjects.module.css'

export async function RelatedProjects({ slugs, title = 'Bu alanda yaptıklarımız' }: { slugs: string[]; title?: string }) {
  if (slugs.length === 0) return null
  const projects = (await getProjectsIfAvailable()).filter(p => slugs.includes(p.slug)).sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug))
  if (!projects.length) return null
  return (
    <WideSection title={title}>
      <div className={styles.grid}>
        {projects.map(project => <ProjectTile key={project.slug} project={toTile(project)} />)}
      </div>
    </WideSection>
  )
}
