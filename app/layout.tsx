import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const inter = localFont({
  src: './fonts/InterVariable.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
  adjustFontFallback: false,
})

const kannada = localFont({
  src: './fonts/NotoSansKannada.woff2',
  variable: '--font-kannada',
  weight: '100 900',
  display: 'swap',
  adjustFontFallback: false,
})

const devanagari = localFont({
  src: './fonts/NotoSansDevanagari.woff2',
  variable: '--font-devanagari',
  weight: '100 900',
  display: 'swap',
  adjustFontFallback: false,
  preload: false,
})

export const metadata: Metadata = {
  icons: { icon: '/rk-sage.svg' },
  title: 'Rajath K | Software Engineer · Full-stack · Applied AI',
  description: 'I’m Rajath K, a Computer Science and Business Systems undergraduate in Bengaluru. Explore my work in software engineering, full-stack development, and applied AI.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${kannada.variable} ${devanagari.variable}`}><body>{children}</body></html>
}
