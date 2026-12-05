import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { CanvasLight, Greeting, Portrait } from '@/components/ui/hero-interactions'
import { buttonVariants } from '@/components/ui/button'
import { TechnologyMarquee } from '@/components/ui/technology-marquee'
import { ProjectCard } from '@/components/ui/project-card'
import { CopyPhone } from '@/components/ui/contact'
import { allProjects, credentials, education, experience, navigation, profile, skills } from '@/lib/portfolio'

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="text-link" href={href}>{children}<ArrowUpRight aria-hidden="true" /></a>
}

const projectsWithPreviews = allProjects.filter(project => project.screenshots?.length)
const writtenProjects = allProjects.filter(project => !project.screenshots?.length)

const contactMethods = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: null, icon: null },
  { label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github, icon: Github },
  { label: 'LinkedIn', value: profile.linkedin.replace('https://www.', ''), href: profile.linkedin, icon: Linkedin },
] as const

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a href="#top" className="monogram" aria-label="Rajath K, home"><Image src="/rk.png" alt="" width={64} height={37} unoptimized /></a>
        <nav aria-label="Main navigation">{navigation.map(([label, href]) => <a key={href} href={href}>{label}{label === 'Contact' && <ArrowUpRight aria-hidden="true" />}</a>)}</nav>
      </div>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <CanvasLight />
        <div className="container hero-inner">
          <div className="hero-content">
            <Greeting />
            <h1 id="hero-title">{profile.name.toUpperCase()}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="actions hero-actions">
              <a className={buttonVariants()} href="#smartforge">Explore my work<ArrowDownRight aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="hero-figure">
            <Portrait />
            <figcaption><MapPin aria-hidden="true" />{profile.location}</figcaption>
          </figure>
        </div>
        <TechnologyMarquee />
      </section>

      <section className="container section" id="work" aria-labelledby="work-title">
        <div className="section-heading"><h2 id="work-title">Selected work</h2><ArrowDown aria-hidden="true" /></div>
        <div className="project-grid">
          {projectsWithPreviews.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
        <section className="more-projects" aria-labelledby="more-projects-title">
          <h3 id="more-projects-title">More projects</h3>
          <div className="project-card-list">
            {writtenProjects.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>
      </section>

      <section id="experience" className="section container" aria-labelledby="experience-title">
        <div className="section-heading"><h2 id="experience-title">Experience</h2></div>
        <ul className="entry-list">{experience.map(item => <li key={item.company}>
          <div><h3>{item.company}</h3><p className="assignment">{item.title}</p><p>{item.detail}</p></div>
          <div className="entry-side"><span className="date">{item.date}</span><Link className="text-link" href={`/projects/${item.projectId}`}>View case study <ArrowUpRight aria-hidden="true" /></Link>{item.link && <ExternalLink href={item.link}>Live</ExternalLink>}</div>
        </li>)}</ul>
      </section>

      <section id="about" className="section container" aria-labelledby="about-title">
        <div className="section-heading"><h2 id="about-title">About me</h2></div>
        <div className="about-grid">
          <div><h3>{education.school}</h3><p>I’m pursuing a {education.degree} in Bengaluru.</p><p className="date">{education.date} · CGPA {education.cgpa}</p></div>
          <div className="skill-list">{skills.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(([label, href]) => <li key={label}><a href={href}>{label}<ArrowUpRight aria-hidden="true" /></a></li>)}</ul></div>)}</div>
        </div>
        <div className="credential-list"><h3>Certifications</h3><ul className="entry-list">{credentials.map(item => <li key={item.title}><div><h4>{item.title}</h4><p>{item.detail}</p></div><div className="entry-side"><span className="date">{item.date}</span>{item.link && <ExternalLink href={item.link}>Credential</ExternalLink>}</div></li>)}</ul></div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="container contact-inner">
          <h2 id="contact-title">Let’s talk about my work.</h2>
          <p>If you’d like to discuss a project or how I could contribute to your team, send me an email.</p>
          <ul className="contact-methods">
            {contactMethods.map(({ label, value, href, icon: Icon }) => (
              <li key={label} className="contact-method">
                {href && Icon ? <a className="contact-link" href={href}>
                  <span className="contact-icon"><Icon aria-hidden="true" /></span>
                  <span className="contact-info"><strong>{label}</strong><span>{value}</span></span>
                  <ArrowUpRight aria-hidden="true" />
                </a> : <CopyPhone value={value} />}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
    <footer className="container site-footer"><span>{profile.name} · {profile.location}</span><a href="#top">Back to top <ArrowUpRight aria-hidden="true" /></a></footer>
  </>
}
