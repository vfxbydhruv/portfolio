'use client'

import { useRef, useState } from 'react'

function legacyCopy(text: string) {
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.appendChild(field)
  field.select()
  const copied = document.execCommand('copy')
  field.remove()
  return copied
}

export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  async function copy() {
    let copied = false
    try {
      await navigator.clipboard.writeText(email)
      copied = true
    } catch {
      copied = legacyCopy(email)
    }
    setState(copied ? 'copied' : 'failed')
    if (timeout.current) clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setState('idle'), 2200)
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">
        {state === 'copied' ? 'Email copied' : state === 'failed' ? 'Copy failed' : 'Copy email address'}
      </span>
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4 shrink-0">
        {state === 'copied' ? (
          <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="1.5" />
        ) : (
          <path d="M5.5 5.5V2.5h8v8h-3M2.5 5.5h8v8h-8z" stroke="currentColor" strokeWidth="1.5" />
        )}
      </svg>
    </button>
  )
}
