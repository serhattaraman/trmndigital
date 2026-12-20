'use client'
import dynamic from 'next/dynamic'

// `ssr: false` must live in a Client Component (Next.js 15+); the home page
// (a Server Component) renders this wrapper instead.
const DigitalMetricsSection = dynamic(() => import('@/components/home/DigitalMetricsSection'), { ssr: false })

export default DigitalMetricsSection
