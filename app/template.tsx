'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'

// The enter animation only plays on client-side navigations. On the first page
// load the server HTML is shown as-is: starting it at opacity 0 kept the LCP
// element invisible until JavaScript had downloaded and hydrated (slow on phones).
let hasNavigated = false

export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = hasNavigated
  useEffect(() => { hasNavigated = true }, [])

  return (
    <motion.div
      // Content wider than the screen (e.g. sections that slide in from the
      // right before they are scrolled into view) made mobile browsers widen
      // the layout viewport, which stretched the fixed navbar and pushed the
      // menu button off-screen. `clip` (unlike `hidden`) creates no scroll
      // container, so sticky/fixed children behave exactly as before.
      style={{ overflowX: 'clip' }}
      initial={animateIn ? { opacity: 0, y: 15 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  )
}
