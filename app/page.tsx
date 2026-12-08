import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { Greeting, Portrait } from '@/components/ui/hero-interactions'
import { TechnologyMarquee } from '@/components/ui/technology-marquee'
import { CopyPhone } from '@/components/ui/contact'
import { CapabilityExplorer } from '@/components/ui/capability-explorer'
import { StudioMenu } from '@/components/ui/studio-menu'
import { disciplines } from '@/lib/disciplines'
import { credentials, education, experience, profile } from '@/lib/portfolio'

const journey = [
  ...experience.map(item => ({
    date: item.date,
    title: item.title,
    context: item.company,
    detail: item.detail,
    projectId: item.projectId,
    link: item.link,
  })),
  ...credentials.map(item => ({
    date: item.date,
    title: item.title,
    context: 'Certification',
    detail: item.detail,
    projectId: undefined,
    link: item.link,
  })),
  {
    date: 'Feb 2025',
    title: 'Office Seat Occupancy Planner',
    context: 'Hack-A-League 3.0',
    detail: 'A workspace allocation workflow developed during a 24-hour national hackathon.',
    projectId: 'seat-planner',
    link: undefined,
  },
  {
    date: education.date,
    title: education.degree,
    context: education.school,
    detail: `Computer Science and Business Systems · CGPA ${education.cgpa}`,
    projectId: undefined,
    link: undefined,
  },
]

const contactMethods = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: null, icon: Phone },
  { label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github, icon: Github },
  { label: 'LinkedIn', value: profile.linkedin.replace('https://www.', ''), href: profile.linkedin, icon: Linkedin },
] as const

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div aria-hidden="true" className="opening-mark">
      <div className="opening-stack">{['Rajath K', ...disciplines.map(room => room.title)].map(label =>
        <span key={label}>{label}</span>
      )}</div>
      <div className="opening-count">Entering the studio</div>
      <div className="opening-track" />
    </div>
    <StudioMenu rooms={disciplines.map(({ id, title }) => ({ id, title }))} />
    <main id="main">
      <section className="hero" id="home" aria-labelledby="hero-title">

        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="status-dot" /> Bengaluru, India <span className="hero-kicker-divider">/</span> Software engineer</p>
            <Greeting />
            <h1 id="hero-title">RAJATH <span>K</span></h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore selected work <ArrowDownRight aria-hidden="true" /></a>
              <a className="button button-quiet" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight aria-hidden="true" /></a>
            </div>
            <div className="hero-index" aria-label="Portfolio overview">
              <span><strong>13</strong> projects</span><span><strong>03</strong> disciplines</span><span><strong>2023–27</strong> B.E.</span>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="portrait-mat"><Portrait /></div>
            <figcaption><span><MapPin aria-hidden="true" /> {profile.location}</span><span>Computer Science & Business Systems</span></figcaption>
            <details className="portrait-details"><summary>My toolkit</summary><p>React · TypeScript · Python<br />Full-stack development and applied AI</p></details>
          </figure>
        </div>
        <a className="scroll-cue" href="#work"><span>Scroll to explore</span><ArrowDown aria-hidden="true" /></a>
      </section>

      <section className="studio-wall" id="work" aria-labelledby="work-title">
        <div className="container">
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title">Inside my studio.</h2>
          <div className="door-wall">{disciplines.map(room => (
            <Link key={room.id} className="studio-door" href={'/work/' + room.id}>
              <span className="door-frame" aria-hidden="true">
                <span className="door-panel"><span className="door-window" /><span className="door-handle" /></span>
              </span>
              <span className="door-label"><small>{room.projects.length} projects</small><strong>{room.title}</strong><span aria-hidden="true">↗</span></span>
            </Link>
          ))}</div>
        </div>
      </section>

      <section className="toolbelt" aria-labelledby="toolbelt-title">
        <div className="container toolbelt-label"><p id="toolbelt-title" className="eyebrow">A few tools in the stack</p><span>Hover or focus an icon to identify it</span></div>
        <TechnologyMarquee />
      </section>

      <section className="section-block capability-section" id="capabilities" aria-labelledby="capabilities-title">
        <div className="container">
          <header className="section-intro">
            <p className="eyebrow">01 / How I build</p>
            <h2 id="capabilities-title">Engineering,<br /><span>from interface to intelligence.</span></h2>
            <p>I work across the product surface and the systems behind it. Explore the areas I use most and the projects where they come together.</p>
          </header>
          <CapabilityExplorer />
        </div>
      </section>

      <section className="section-block story-section" id="story" aria-labelledby="story-title">
        <div className="container">
          <header className="section-intro section-intro-inline">
            <div><p className="eyebrow">03 / My journey</p><h2 id="story-title">Learning by<br /><span>making things work.</span></h2></div>
            <p>A record of my education, project work, and learning milestones so far.</p>
          </header>
          <ol className="journey-list">
            {journey.map((item, index) => <li key={`${item.date}-${item.title}`} className="journey-item">
              <span className="journey-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="journey-date">{item.date}</span>
              <div className="journey-description"><p className="eyebrow">{item.context}</p><h3>{item.title}</h3><p>{item.detail}</p></div>
              <div className="journey-links">
                {item.projectId && <Link href={`/projects/${item.projectId}`}>Related project <ArrowUpRight aria-hidden="true" /></Link>}
                {item.link && <a href={item.link} target="_blank" rel="noreferrer">Open reference <ArrowUpRight aria-hidden="true" /></a>}
              </div>
            </li>)}
          </ol>
        </div>
      </section>

      <section className="section-block about-section" id="about" aria-labelledby="about-title">
        <div className="container about-layout">
          <header className="section-intro"><p className="eyebrow">04 / Beyond the code</p><h2 id="about-title">Understand the problem.<br /><span>Then build the system.</span></h2></header>
          <div className="about-copy"><p>I tend to begin by asking what decision a product should make easier. That question shapes interfaces like map-first discovery, lending records, case timelines, and finite-capacity schedules.</p><p>I build across the UI, APIs, and data model. I’m especially interested in applied AI when it makes those workflows more traceable and useful.</p><a className="text-link" href="#work">See how that shows up in my projects <ArrowDownRight aria-hidden="true" /></a></div>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="container contact-layout">
          <div className="contact-heading"><p className="eyebrow">05 / Contact</p><h2 id="contact-title">Let’s build<br /><span>something useful.</span></h2><p>If you have a project or role in mind, I’d be glad to hear about it.</p><a className="button button-primary" href={`mailto:${profile.email}`}>Email Rajath <ArrowUpRight aria-hidden="true" /></a></div>
          <ul className="contact-methods">
            {contactMethods.map(({ label, value, href, icon: Icon }) => <li key={label} className="contact-method">
              {href && Icon ? <a className="contact-link" href={href} target={label === 'Email' ? undefined : '_blank'} rel={label === 'Email' ? undefined : 'noreferrer'}>
                <span className="contact-icon"><Icon aria-hidden="true" /></span><span className="contact-info"><strong>{label}</strong><span>{value}</span></span><ArrowUpRight aria-hidden="true" />
              </a> : <CopyPhone value={value} />}
            </li>)}
          </ul>
        </div>
      </section>
    </main>
    <footer className="site-footer"><div className="container site-footer-inner"><a href="#home" className="footer-mark" aria-label="Back to top"><Image src="/rk-sage.svg" alt="" width={48} height={28} unoptimized /> <span>Rajath K</span></a><span>Software Engineer · Bengaluru, India</span><a href="#home">Back to top <ArrowUpRight aria-hidden="true" /></a></div></footer>
  </>
}
