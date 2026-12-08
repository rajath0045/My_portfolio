'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { caseStudyFeatures, caseStudyProjects, type ProjectFeature } from '@/lib/case-studies'
import { disciplines } from '@/lib/disciplines'
import type { Project, ProjectSnapshot } from '@/lib/portfolio'

const projectOrder = [
  'nexus-ai', 'smartforge', 'propertyhub', 'loan-platform', 'travel-journal', 'lead-crm', 'textile-erp',
  'product-page', 'weather', 'calendar-mcp', 'aiops', 'pixel-perfect', 'seat-planner',
]
const projects = projectOrder.map(id => caseStudyProjects.find(project => project.id === id)).filter((project): project is Project => Boolean(project))
const projectGroups = [{ id: 'all', title: 'All work' }, ...disciplines.map(({ id, title }) => ({ id, title }))]

function featureScreenshots(feature: ProjectFeature | undefined, project: Project): readonly ProjectSnapshot[] {
  return feature?.images.length ? feature.images : project.screenshots ?? []
}

export function ProjectExplorer() {
  const [activeGroup, setActiveGroup] = useState('all')
  const [activeProjectId, setActiveProjectId] = useState('nexus-ai')
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  const visibleProjects = activeGroup === 'all'
    ? projects
    : projects.filter(project => disciplines.find(group => group.id === activeGroup)?.projects.some(item => item.id === project.id))
  const activeProject = projects.find(project => project.id === activeProjectId) ?? projects[0]
  const features = caseStudyFeatures[activeProject.id] ?? []
  const activeFeature = features[activeFeatureIndex]
  const screenshots = featureScreenshots(activeFeature, activeProject)
  const activeImage = screenshots[activeImageIndex]

  function selectProject(projectId: string) {
    setActiveProjectId(projectId)
    setActiveFeatureIndex(0)
    setActiveImageIndex(0)
  }

  function selectGroup(groupId: string) {
    setActiveGroup(groupId)
    const firstProject = groupId === 'all'
      ? projects[0]
      : projects.find(project => disciplines.find(group => group.id === groupId)?.projects.some(item => item.id === project.id))
    if (firstProject) selectProject(firstProject.id)
  }

  useEffect(() => {
    function selectHashProject() {
      const projectId = decodeURIComponent(window.location.hash.slice(1))
      if (projects.some(project => project.id === projectId)) {
        setActiveGroup('all')
        selectProject(projectId)
      }
    }
    selectHashProject()
    window.addEventListener('hashchange', selectHashProject)
    return () => window.removeEventListener('hashchange', selectHashProject)
  }, [])

  const previousImage = () => setActiveImageIndex(index => (index - 1 + screenshots.length) % screenshots.length)
  const nextImage = () => setActiveImageIndex(index => (index + 1) % screenshots.length)

  return <div className="project-explorer">
    <div className="project-explorer-controls">
      <div className="project-filter" role="group" aria-label="Filter projects by discipline">
        {projectGroups.map(group => <button key={group.id} className={activeGroup === group.id ? 'is-active' : ''} type="button" aria-pressed={activeGroup === group.id} onClick={() => selectGroup(group.id)}>{group.title}</button>)}
      </div>
      <div className="project-index" aria-label="Projects">
        {visibleProjects.map((project, index) => <motion.button
          id={project.id}
          key={project.id}
          className={activeProject.id === project.id ? 'is-active' : ''}
          type="button"
          aria-current={activeProject.id === project.id ? 'true' : undefined}
          layout
          onMouseEnter={() => selectProject(project.id)}
          onFocus={() => selectProject(project.id)}
          onClick={() => selectProject(project.id)}
        >
          <span className="project-index-number">{String(index + 1).padStart(2, '0')}</span>
          <span className="project-index-title">{project.title}</span>
          <ArrowDownRight aria-hidden="true" />
        </motion.button>)}
      </div>
      <p className="project-index-note">Select a project to explore its interface and implementation.</p>
    </div>

    <p className="sr-only" aria-live="polite">Showing project: {activeProject.title}</p>
    <AnimatePresence mode="wait" initial={false}>
    <motion.article className="project-spotlight" aria-labelledby="selected-project-title" key={activeProject.id} layout
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.99 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="project-spotlight-heading">
        <div><p className="eyebrow">{activeProject.category} <span aria-hidden="true">/</span> {activeProject.date}</p><h3 id="selected-project-title">{activeProject.title}</h3><p className="project-spotlight-summary">{activeProject.summary}</p></div>
        <Link className="project-detail-link" href={`/projects/${activeProject.id}`}>Full case study <ArrowUpRight aria-hidden="true" /></Link>
      </header>

      <div className="project-spotlight-grid">
        <div className="project-visual-column">
          {activeImage ? <motion.figure className="project-visual" onPanEnd={(_, info) => {
            if (screenshots.length > 1 && info.offset.x < -50) nextImage()
            if (screenshots.length > 1 && info.offset.x > 50) previousImage()
          }} style={{ touchAction: 'pan-y' }}>
            <Image key={activeImage.src} src={activeImage.src} alt={activeImage.caption} width={activeImage.width ?? 1440} height={activeImage.height ?? 900} sizes="(max-width: 900px) 100vw, 62vw" priority={activeProject.id === 'nexus-ai'} />
            <figcaption><span>{activeFeature?.title ?? activeProject.title}</span><span>{activeImage.caption}</span></figcaption>
          </motion.figure> : <figure className="project-visual project-workflow-visual">
            <figcaption><span>Workflow overview</span><span>{activeProject.title}</span></figcaption>
            <ol>{(activeProject.steps?.length ? activeProject.steps : [activeProject.problem, activeProject.build]).map((step, index) => <li key={`${index}-${step}`}><span>{String(index + 1).padStart(2, '0')}</span><span>{step}</span></li>)}</ol>
          </figure>}

          {screenshots.length > 1 && <div className="project-image-controls">
            <button type="button" className="project-image-arrow" aria-label="Previous project image" onClick={previousImage}><ChevronLeft aria-hidden="true" /></button>
            <div className="project-thumbnails" aria-label="Project screenshots">
              {screenshots.map((snapshot, index) => <button key={snapshot.src} className={index === activeImageIndex ? 'is-active' : ''} type="button" aria-label={`Show screenshot: ${snapshot.caption}`} aria-pressed={index === activeImageIndex} onClick={() => setActiveImageIndex(index)}>
                <Image src={snapshot.src} alt="" width={snapshot.width ?? 1440} height={snapshot.height ?? 900} sizes="120px" />
              </button>)}
            </div>
            <button type="button" className="project-image-arrow" aria-label="Next project image" onClick={nextImage}><ChevronRight aria-hidden="true" /></button>
          </div>}
        </div>

        <div className="project-story">
          <section><p className="eyebrow">The problem</p><p>{activeProject.problem}</p></section>
          <section><p className="eyebrow">What I built</p><p>{activeProject.build}</p></section>
          <section><p className="eyebrow">Engineering decision</p><p>{activeProject.decision}</p></section>
          <section className="project-stack-section"><p className="eyebrow">Technology</p><p className="project-stack">{activeProject.stack.join(' · ')}</p></section>
          {activeFeature?.detail && <section className="project-feature-detail"><p className="eyebrow">In this view</p><p>{activeFeature.detail}</p></section>}
          {features.length > 1 && <nav className="project-feature-nav" aria-label={`${activeProject.title} feature views`}>
            {features.map((feature, index) => <button key={feature.title} type="button" aria-pressed={activeFeatureIndex === index} className={activeFeatureIndex === index ? 'is-active' : ''} onClick={() => { setActiveFeatureIndex(index); setActiveImageIndex(0) }}>{String(index + 1).padStart(2, '0')} {feature.title}</button>)}
          </nav>}
          <div className="project-outbound-links">
            <Link href={`/projects/${activeProject.id}`}>Read full case study <ArrowUpRight aria-hidden="true" /></Link>
            {activeProject.live && <a href={activeProject.live} target="_blank" rel="noreferrer">Open live project <ArrowUpRight aria-hidden="true" /></a>}
          </div>
        </div>
      </div>
      <footer className="project-spotlight-footer"><span>{activeProject.id.toUpperCase()}</span><span>{String(projects.findIndex(project => project.id === activeProject.id) + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span></footer>
    </motion.article>
    </AnimatePresence>
  </div>
}
