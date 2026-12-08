import { disciplines } from '@/lib/disciplines'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Workflow } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { ProjectPreview } from '@/components/ui/project-card'
import { Schedule } from '@/components/ui/schedule'
import { caseStudyFeatures, caseStudyProjects, sourceNotes } from '@/lib/case-studies'

type RouteProps = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return caseStudyProjects.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { id } = await params
  const project = caseStudyProjects.find(item => item.id === id)
  return project ? { title: `${project.title} | Rajath K`, description: project.summary } : {}
}

export default async function ProjectPage({ params }: RouteProps) {
  const { id } = await params
  const project = caseStudyProjects.find(item => item.id === id)
  if (!project) notFound()

  const features = caseStudyFeatures[id] ?? []
  const room = disciplines.find(item => item.projects.some(entry => entry.id === id))
  const back = { href: room ? `/work/${room.id}#${id}` : "/#work", label: room?.title ?? "All disciplines" }

  return <main className="container case-study">
    <a className="text-link" href={back.href}><ArrowLeft aria-hidden="true" /> {back.label}</a>
    <header className="case-study-header">
      <p className="category">{project.category} <span className="date">· {project.date}</span></p>
      <h1>{project.title}</h1>
      <p className="case-study-summary">{project.summary}</p>
      <ul className="stack" aria-label="Technology">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
      {project.live && <a className={buttonVariants()} href={project.live}>Open live project <ArrowUpRight aria-hidden="true" /></a>}
    </header>
    <div className="case-study-layout">
      <div className="case-study-copy">
        <section><h2>The problem</h2><p>{project.problem}</p></section>
        <section><h2>What I built</h2><p>{project.build}</p></section>
        <section><h2>Engineering decisions</h2><p>{project.decision}</p></section>
      </div>
      <div className="case-study-visuals">
        {id === 'smartforge' ? <Schedule /> : <figure className="workflow">
          <figcaption className="diagram-caption"><Workflow aria-hidden="true" />Illustrative workflow</figcaption>
          {id === 'aiops' ? <div className="agent-flow">
            <p>Request → Bedrock agent</p>
            <ul>
              <li><strong>Read-only</strong><span>Lambda → CloudTrail lookup</span></li>
              <li><strong>Confirmation required</strong><span>Confirm → Lambda → EC2 state change</span></li>
            </ul>
          </div> : <ol className="flow-steps">{project.steps?.map(step => <li key={step}>{step}</li>)}</ol>}
        </figure>}
      </div>
    </div>
    {features.length > 0 && <section className="case-study-gallery" aria-labelledby="walkthrough-title">
      <h2 id="walkthrough-title">Feature walkthrough</h2>
      {features.length >= 3 && <ul className="case-study-index" aria-label="Walkthrough sections">
        {features.map(({ title }, index) => <li key={title}><a href={`#feature-${index + 1}`}>{title}</a></li>)}
      </ul>}
      {features.map(({ title, detail, images }, index) => <section className="case-study-feature" key={title} aria-labelledby={`feature-${index + 1}`}>
        <h3 id={`feature-${index + 1}`}>{title}</h3>
        <p>{detail}</p>
        {images.length > 0 && <div className="case-study-screenshots">
          {images.map(snapshot => <figure key={snapshot.src} className={snapshot.height && snapshot.height > (snapshot.width ?? 1440) ? 'portrait-snapshot' : undefined}>
            <a href={snapshot.src} aria-label={`Open full-size screenshot: ${snapshot.caption}`}>
              <ProjectPreview snapshot={snapshot} sizes="(max-width: 760px) 100vw, 600px" />
            </a>
            <figcaption>{snapshot.caption}</figcaption>
          </figure>)}
        </div>}
      </section>)}
    </section>}
    {sourceNotes[id] && <p className="case-study-note">{sourceNotes[id]}</p>}
  </main>
}
