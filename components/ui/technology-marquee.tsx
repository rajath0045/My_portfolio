import Image from 'next/image'
import { technology } from '@/lib/portfolio'

export function TechnologyMarquee() {
  return <section className="container technology" aria-label="Technology stack">
    <div className="technology-viewport">
      <div className="technology-track">
        {[false, true].map(copy => <ul key={String(copy)} className="technology-list" aria-hidden={copy || undefined}>
          {technology.map(([name, href, icon]) => <li key={icon}>
            <a className="technology-tile" href={'/projects/' + href.slice(1)} aria-label={name} data-brand={icon} tabIndex={copy ? -1 : undefined}>
              <Image className="technology-icon" src={`/tech/${icon}.svg`} alt="" width={40} height={40} unoptimized />
              <span className="technology-label" aria-hidden="true">{name}</span>
            </a>
          </li>)}
        </ul>)}
      </div>
    </div>
  </section>
}
