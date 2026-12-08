'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const navigation = [
  { label: 'Capabilities', href: '#capabilities', id: 'capabilities' },
  { label: 'Selected work', href: '#work', id: 'work' },
  { label: 'Journey', href: '#story', id: 'story' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const

export function PortfolioNav() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = ['home', ...navigation.map(({ id }) => id)]
      .map(id => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-24% 0px -62% 0px', threshold: [0, 0.15, 0.4] })

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return <header className="site-header">
    <div className="container header-inner">
      <Link href="#home" className="monogram" aria-label="Rajath K, home">
        <Image src="/rk-sage.svg" alt="" width={64} height={37} priority unoptimized />
      </Link>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map(({ label, href, id }) => <Link key={id} href={href} aria-current={activeSection === id ? 'location' : undefined}>
          {label}{id === 'contact' && <span aria-hidden="true">↗</span>}
        </Link>)}
      </nav>
    </div>
  </header>
}
