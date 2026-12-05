'use client'

import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

export function ParallaxComponent({ children }: { children: ReactNode }) {
  const preview = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: preview, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-2%', '2%'])

  return <div ref={preview} className="parallax-preview">
    <motion.div className="parallax-layer" style={{ y }}>{children}</motion.div>
  </div>
}
