import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/lib/projects'
import { splitTitle } from '@/lib/richText'
import styles from './ProjectTile.module.css'

export type TileProject = Pick<Project, 'slug' | 'title' | 'summary' | 'category' | 'technologies'> & { image: string | null }

/** Client-safe: receives a plain, already-shaped object. */
export function ProjectTile({ project }: { project: TileProject }) {
  const { name, descriptor } = splitTitle(project.title)
  return (
    <article className={styles.tile}>
      <div className={styles.shot}>
        {project.image
          ? <Image src={project.image} alt="" fill quality={90} sizes="(max-width: 40rem) 100vw, (max-width: 60rem) 50vw, 33vw" />
          : <span className={styles.blank} aria-hidden>{name}</span>}
      </div>
      <div className={styles.text}>
      <h3><Link href={`/projeler/${project.slug}`}>{name}</Link></h3>
      <p>{descriptor ?? project.category}</p>
      </div>
    </article>
  )
}
