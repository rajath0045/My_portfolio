'use client'

import Link from 'next/link'
import { ArrowUpRight, BrainCircuit, Code2, Database, Server, Wrench, type LucideIcon } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { caseStudyProjects } from '@/lib/case-studies'
import { capabilities } from '@/lib/capabilities'

const icons: Record<string, LucideIcon> = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  'applied-ai': BrainCircuit,
  tools: Wrench,
}

export function CapabilityExplorer() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const active = capabilities[activeIndex]
  const ActiveIcon = icons[active.id]

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let nextIndex = activeIndex
    if (event.key === 'ArrowRight') nextIndex = (activeIndex + 1) % capabilities.length
    else if (event.key === 'ArrowLeft') nextIndex = (activeIndex - 1 + capabilities.length) % capabilities.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = capabilities.length - 1
    else return
    event.preventDefault()
    setActiveIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return <div className="capability-explorer">
    <div className="capability-tabs" role="tablist" aria-label="Engineering capabilities" onKeyDown={handleKeyDown}>
      {capabilities.map((group, index) => <button
        key={group.id}
        ref={element => { tabRefs.current[index] = element }}
        id={`cap-tab-${group.id}`}
        className="capability-tab"
        type="button"
        role="tab"
        aria-selected={activeIndex === index}
        aria-controls="capability-panel"
        tabIndex={activeIndex === index ? 0 : -1}
        onClick={() => setActiveIndex(index)}
      >
        <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span><span>{group.label}</span>
      </button>)}
    </div>
    <section id="capability-panel" className="capability-panel" role="tabpanel" aria-labelledby={`cap-tab-${active.id}`} tabIndex={0}>
      <div className="capability-panel-heading"><ActiveIcon aria-hidden="true" /><p className="eyebrow">Engineering practice / {String(activeIndex + 1).padStart(2, '0')}</p><h3>{active.label}</h3><p>{active.summary}</p></div>
      <div className="capability-practice"><p className="eyebrow">What this looks like</p><ul>{active.practices.map(item => <li key={item}>{item}</li>)}</ul></div>
      <div className="capability-tools"><p className="eyebrow">Tools used</p><p>{active.tools.join(' · ')}</p></div>
      <div className="capability-projects"><p className="eyebrow">Related projects</p><ul>{active.projectIds.map(id => {
        const project = caseStudyProjects.find(item => item.id === id)
        return project ? <li key={id}><Link href={`/projects/${id}`}>{project.title}<ArrowUpRight aria-hidden="true" /></Link></li> : null
      })}</ul></div>
    </section>
  </div>
}
