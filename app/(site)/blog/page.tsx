import { BlogList } from '@/components/site/BlogList'
import { PageHead } from '@/components/site/PageHead'
import { POSTS, toCard } from '@/lib/content/posts'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Blog & Rehberler | TRMN Digital',
  description: 'Web tasarımı, özel yazılım geliştirme ve dijital strateji üzerine uzman görüşleri ve rehberler.',
  path: '/blog',
})

export default function BlogPage() {
  return (
    <>
      <PageHead current="Blog" title="Karar vermeden önce okuyun" lead="Web, yazılım ve reklam üzerine kısa rehberler." />
      <BlogList posts={POSTS.map(toCard)} />
    </>
  )
}
