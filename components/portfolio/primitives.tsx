import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { ArrowUpRight } from './vectors'

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      data-reveal
      className={cn('flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em]', className)}
    >
      <span aria-hidden="true" className="size-2 rotate-45 bg-current" />
      {children}
    </p>
  )
}

export function Headline({
  lines,
  as: Tag = 'h2',
  hero = false,
  className,
}: {
  lines: string[]
  as?: 'h1' | 'h2'
  hero?: boolean
  className?: string
}) {
  const trigger = hero ? { 'data-hero-lines': '' } : { 'data-lines': '' }
  return (
    <Tag {...trigger} className={cn('font-display uppercase leading-[0.92] tracking-[-0.02em]', className)}>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]">
          <span data-line className="block">
            {line}
            {index < lines.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </Tag>
  )
}

export function CtaLink({
  href,
  children,
  variant = 'solid',
  external = false,
  sound = 'click',
  className,
}: {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline'
  external?: boolean
  sound?: 'click' | 'whoosh'
  className?: string
}) {
  return (
    <a
      href={href}
      data-magnetic
      data-sound={sound}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group inline-flex items-center justify-center gap-3 rounded-full border px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-300',
        variant === 'solid'
          ? 'border-content bg-content text-surface hover:bg-transparent hover:text-content'
          : 'border-content/40 text-content hover:border-content hover:bg-content hover:text-surface',
        className,
      )}
    >
      <span>{children}</span>
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  )
}
