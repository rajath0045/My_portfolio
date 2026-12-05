'use client'

import { useState } from 'react'
import { Phone } from 'lucide-react'

export function CopyPhone({ value }: { value: string }) {
  const [status, setStatus] = useState<'ready' | 'copied' | 'failed'>('ready')

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return <>
    <button type="button" className="contact-link contact-copy" onClick={copy} aria-label={`Copy phone number ${value}`}>
      <span className="contact-icon"><Phone aria-hidden="true" /></span>
      <span className="contact-info"><strong>Phone</strong><span>{value}</span></span>
      <span className="contact-copy-hint" data-copied={status === 'copied'} aria-hidden="true">{status === 'copied' ? 'Copied' : 'Click to copy'}</span>
    </button>
    <span className={status === 'failed' ? 'copy-error' : 'sr-only'} role="status">
      {status === 'copied' ? 'Phone number copied.' : status === 'failed' ? 'Couldn’t copy the phone number.' : ''}
    </span>
  </>
}
