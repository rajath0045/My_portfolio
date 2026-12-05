'use client'

import { useCallback, useEffect, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { profile } from '@/lib/portfolio'

export function Greeting() {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % profile.greetings.length), 1750)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  const greeting = profile.greetings[reduceMotion ? 0 : index]
  return <div className="greeting">
    <span className="sr-only" lang="kn">{profile.greetings[0].text}</span>
    <span className="greeting-window" aria-hidden="true">
      {profile.greetings.map(word => <span className="greeting-sizer" key={word.lang} lang={word.lang}>{word.text}</span>)}
      {reduceMotion ? <span lang={greeting.lang}>{greeting.text}</span> : (
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={greeting.lang}
            lang={greeting.lang}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            {greeting.text}
          </motion.span>
        </AnimatePresence>
      )}
    </span>
  </div>
}

export function CanvasLight() {
  function illuminate(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
  }

  return <div className="canvas" aria-hidden="true" onPointerMove={illuminate} />
}

export function Portrait() {
  const [missing, setMissing] = useState(false)
  const checkImage = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth === 0) setMissing(true)
  }, [])

  return <div className="portrait">
    {profile.portrait && !missing
      // A fixed crop removes the printed name while retaining the full head.
      ? <img ref={checkImage} src={profile.portrait} alt="Rajath K" width={413} height={531} fetchPriority="high" draggable={false} onError={() => setMissing(true)} />
      : <span>{profile.initials}</span>}
  </div>
}
