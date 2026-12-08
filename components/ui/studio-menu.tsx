'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const clock = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })

export function StudioMenu({ rooms }: { rooms: { id: string; title: string }[] }) {
  const [time, setTime] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()))
    tick()
    const timer = setInterval(tick, 15000)
    return () => clearInterval(timer)
  }, [])
  return <header className="studio-bar">
    <Link href="/#home" aria-label="Rajath K home"><Image src="/rk-sage.svg" alt="" width={52} height={30} /></Link>
    <span>Bengaluru <time>{time}</time></span>
    <button onClick={() => dialog.current?.showModal()}>Menu ☰</button>
    <dialog ref={dialog} className="studio-menu">
      <button autoFocus onClick={() => dialog.current?.close()}>Close ×</button>
      <nav aria-label="Portfolio sections" onClick={() => dialog.current?.close()}>
        <Link href="/#home">Home</Link>
        {rooms.map(room => <Link key={room.id} href={'/work/' + room.id}>{room.title}</Link>)}
        <Link href="/#story">My journey</Link><Link href="/#contact">Contact</Link>
      </nav>
    </dialog>
  </header>
}
