import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ProjectTransition } from '@/components/ui/project-transition'
import { ParallaxComponent } from '@/components/ui/parallax-scrolling'
import type { Project, ProjectSnapshot } from '@/lib/portfolio'

export function ProjectPreview({ snapshot, sizes }: { snapshot: ProjectSnapshot; sizes: string }) {
  return <Image src={snapshot.src} alt={snapshot.caption} width={snapshot.width ?? 1440} height={snapshot.height ?? 900} sizes={sizes} />
}

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.screenshots?.[0]
  const href = `/projects/${project.id}`

  return <ProjectTransition id={project.id}>
    {cover && <Link href={href} className="project-preview-link" aria-label={`Open ${project.title} preview`}>
      <ParallaxComponent>
        <div className="project-preview project-screenshot">
          <ProjectPreview snapshot={cover} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 300px" />
        </div>
      </ParallaxComponent>
    </Link>}
    <div className="project-card-content">
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <Link href={href} className="project-card-action" aria-label={`View project: ${project.title}`}>View project <ArrowRight aria-hidden="true" /></Link>
    </div>
  </ProjectTransition>
}
