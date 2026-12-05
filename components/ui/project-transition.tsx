'use client'

import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useTransform, type MotionStyle } from 'motion/react'

export function ProjectTransition({ children, id }: { children: ReactNode; id: string }) {
  const slot = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: slot, offset: ['start end', 'start 54%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, skipInitialAnimation: true })
  const scatter = useTransform(progress, [0, 1], [1, 0])

  return <div ref={slot} className="project-card-slot">
    <motion.article id={id} className="project-card" style={{ '--scatter': scatter } as MotionStyle}>
      {children}
    </motion.article>
  </div>
}
