import { StudioMenu } from '@/components/ui/studio-menu'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { disciplines } from '@/lib/disciplines'
import { ProjectPreview } from '@/components/ui/project-card'

type Props = { params: Promise<{ discipline: string }> }

export function generateStaticParams() {
  return disciplines.map(room => ({ discipline: room.id }))
}

export async function generateMetadata({ params }: Props) {
  const { discipline } = await params
  const room = disciplines.find(item => item.id === discipline)
  return { title: room && room.title + ' | Rajath K', description: room?.intro }
}

export default async function WorkRoom({ params }: Props) {
  const { discipline } = await params
  const room = disciplines.find(item => item.id === discipline)
  if (!room) notFound()
  const next = disciplines[(disciplines.indexOf(room) + 1) % disciplines.length]

  return <><StudioMenu rooms={disciplines.map(({ id, title }) => ({ id, title }))} /><main className="room-page container">
    <nav aria-label="Portfolio"><Link href="/#work">← All disciplines</Link><Link href="/#contact">Contact ↗</Link></nav>
    <header><p className="eyebrow">Selected work · {room.projects.length} projects</p><h1>{room.title}</h1><p>{room.intro}</p></header>
    <div className="room-stack">{room.projects.map(project => {
      const cover = project.screenshots?.[0]
      return <article key={project.id} id={project.id} className="room-project">
        <div><p className="eyebrow">{project.category}</p><h2>{project.title}</h2><p>{project.summary}</p>
          <ul className="stack">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
          <Link className="button button-primary" href={'/projects/' + project.id}>Read case study ↗</Link>
        </div>
        {cover && <Link className="room-screen" aria-label={'Explore ' + project.title} href={'/projects/' + project.id}><ProjectPreview snapshot={cover} sizes="(max-width: 760px) 92vw, 50vw" /></Link>}
      </article>
    })}</div>
    <footer><Link href={'/work/' + next.id}>Explore {next.title} →</Link><Link href="/#work">All disciplines</Link></footer>
  </main></>
}
