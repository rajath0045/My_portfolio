import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { CanvasLight, Greeting, Portrait } from '@/components/ui/hero-interactions'
import { buttonVariants } from '@/components/ui/button'
import { TechnologyMarquee } from '@/components/ui/technology-marquee'
import { ProjectCard } from '@/components/ui/project-card'
import { CopyPhone } from '@/components/ui/contact'
import { credentials, education, experience, profile, skills } from '@/lib/portfolio'
import { disciplines } from '@/lib/disciplines'

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="text-link" href={href}>{children}<ArrowUpRight aria-hidden="true" /></a>
}

const pageNavigation = [
  ['Web', '#web-development'],
  ['Applied AI', '#applied-ai'],
  ['Product design', '#ui-ux-design'],
  ['My story', '#experience'],
  ['About', '#about'],
  ['Contact', '#contact'],
] as const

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
        <nav aria-label="Main navigation">{pageNavigation.map(([label, href]) => <a key={href} href={href}>{label}{label === 'Contact' && <ArrowUpRight aria-hidden="true" />}</a>)}</nav>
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
              <a className={buttonVariants()} href="#disciplines">Explore my work<ArrowDownRight aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="hero-figure">
            <Portrait />
            <figcaption><MapPin aria-hidden="true" />{profile.location}</figcaption>
          </figure>
        </div>
        <TechnologyMarquee />
      </section>

      <div id="disciplines" className="discipline-work">
        <section className="container discipline-index" aria-labelledby="discipline-index-title">
          <div className="discipline-index-heading">
            <p className="eyebrow">Selected work</p>
            <h2 id="discipline-index-title">My work, by discipline</h2>
          </div>
          <p className="discipline-index-note">Three parts of my practice, each grounded in projects I’ve built and the decisions behind them.</p>
          <nav className="discipline-doors" aria-label="Explore disciplines">
            {disciplines.map((discipline, index) => <a key={discipline.id} className="discipline-door" href={`#${discipline.id}`}>
              <span className="discipline-door-top"><span className="eyebrow">{String(index + 1).padStart(2, '0')} / 03</span><span className="discipline-door-count">{String(discipline.projects.length).padStart(2, '0')} projects</span></span>
              <span className="discipline-door-title">{discipline.title}</span>
              <span className="discipline-door-projects">{discipline.projects.slice(0, 2).map(project => project.title).join(' · ')}{discipline.projects.length > 2 && ` · +${discipline.projects.length - 2}`}</span>
              <ArrowDownRight aria-hidden="true" />
            </a>)}
          </nav>
        </section>

        {disciplines.map((discipline, index) => <section key={discipline.id} className="container discipline-section" id={discipline.id} aria-labelledby={`${discipline.id}-title`}>
          <header className="discipline-heading">
            <div className="discipline-title-group">
              <p className="eyebrow">{discipline.eyebrow}</p>
              <h2 id={`${discipline.id}-title`}>{discipline.title}</h2>
            </div>
            <p className="discipline-intro">{discipline.intro}</p>
            <a className="discipline-next" href={`#${disciplines[(index + 1) % disciplines.length].id}`} aria-label={`Continue to ${disciplines[(index + 1) % disciplines.length].title}`}>
              <span>{String(index + 1).padStart(2, '0')} / {String(disciplines.length).padStart(2, '0')}</span><ArrowDown aria-hidden="true" />
            </a>
          </header>
          <div className="project-grid">
            {discipline.projects.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>)}
      </div>

      <section id="experience" className="section container" aria-labelledby="experience-title">
        <div className="section-heading"><div><p className="eyebrow">My story</p><h2 id="experience-title">The work behind the work</h2></div><ArrowDown aria-hidden="true" /></div>
        <ol className="story-timeline">
          {experience.map(item => <li key={item.company} className="story-entry">
            <span className="story-date date">{item.date}</span>
            <div className="story-copy"><p className="assignment">{item.title}</p><h3>{item.company}</h3><p>{item.detail}</p></div>
            <div className="story-links"><Link className="text-link" href={`/projects/${item.projectId}`}>View case study <ArrowUpRight aria-hidden="true" /></Link>{item.link && <ExternalLink href={item.link}>Live project</ExternalLink>}</div>
          </li>)}
          <li className="story-entry">
            <span className="story-date date">{education.date}</span>
            <div className="story-copy"><p className="assignment">Education</p><h3>{education.degree}</h3><p>{education.school} · CGPA {education.cgpa}</p></div>
          </li>
        </ol>
      </section>

      <section id="about" className="section container" aria-labelledby="about-title">
        <div className="section-heading"><h2 id="about-title">About me</h2></div>
        <div className="about-grid"><div className="about-statement"><p className="eyebrow">How I work</p><p>I bring interface, backend, and data decisions together to make useful products. My projects show how I approach each part.</p></div><div className="skill-list">{skills.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(([label, href]) => <li key={label}><a href={href}>{label}<ArrowUpRight aria-hidden="true" /></a></li>)}</ul></div>)}</div></div>
        <div className="credential-list"><h3>Certifications</h3><ul className="entry-list">{credentials.map(item => <li key={item.title}><div><h4>{item.title}</h4><p>{item.detail}</p></div><div className="entry-side"><span className="date">{item.date}</span>{item.link && <ExternalLink href={item.link}>Credential</ExternalLink>}</div></li>)}</ul></div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="container contact-inner">
          <div className="contact-heading"><p className="eyebrow">Contact</p><h2 id="contact-title">Have a project in mind?</h2><p>If you’d like to discuss a project or how I could contribute to your team, send me an email.</p></div>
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
