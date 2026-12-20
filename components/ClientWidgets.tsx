'use client'
import dynamic from 'next/dynamic'

// Client-only widgets. `ssr: false` must live in a Client Component (Next.js 15+),
// so the root layout (a Server Component) renders these wrappers instead.
export const Chatbot = dynamic(() => import('@/components/Chatbot/Chatbot'), { ssr: false })
export const ExitIntentPopup = dynamic(() => import('@/components/ExitIntentPopup'), { ssr: false })
export const StickyBar = dynamic(() => import('@/components/StickyBar'), { ssr: false })
