import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Workflow } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { ProjectPreview } from '@/components/ui/project-card'
import { Schedule } from '@/components/ui/schedule'
import { allProjects } from '@/lib/portfolio'

type RouteProps = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return allProjects.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { id } = await params
  const project = allProjects.find(item => item.id === id)
  return project ? { title: `${project.title} | Rajath K`, description: project.summary } : {}
}

export default async function ProjectPage({ params }: RouteProps) {
  const { id } = await params
  const project = allProjects.find(item => item.id === id)
  if (!project) notFound()

  return <main className="container case-study">
    <a className="text-link" href={`/#${project.id}`}><ArrowLeft aria-hidden="true" /> Back to projects</a>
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
    {project.screenshots?.length ? <section className="case-study-gallery" aria-labelledby="screenshots-title">
      <h2 id="screenshots-title">Frontend snapshots</h2>
      <div className="case-study-screenshots">
        {project.screenshots.map(snapshot => <figure key={snapshot.src}>
          <a href={snapshot.src} aria-label={`Open full-size screenshot: ${snapshot.caption}`}>
            <ProjectPreview snapshot={snapshot} sizes="(max-width: 760px) 100vw, 900px" />
          </a>
          <figcaption>{snapshot.caption}</figcaption>
        </figure>)}
      </div>
    </section> : null}
  </main>
}
