'use client'

import { useEffect, useState } from 'react'
import { navLinks, site } from '@/lib/site'
import { cn } from '@/lib/utils'
import { SoundToggle } from './sound-toggle'
import { ArrowUpRight, Monogram } from './vectors'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const link of navLinks) {
      const section = document.getElementById(link.href.slice(1))
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 768px)')
    const close = () => setOpen(false)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <>
      <header data-hero-fade className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
        <div className="theme-deep relative mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-content/15 bg-surface py-2 pl-5 pr-2 text-content">
          <a
            href="#home"
            data-sound="nav"
            aria-label="Dhruv Dubey, back to top"
            onClick={() => setOpen(false)}
            className="flex items-center rounded-full py-2"
          >
            <Monogram className="h-5 w-auto" />
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const current = active === link.href.slice(1)
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      data-sound="whoosh"
                      aria-current={current ? 'true' : undefined}
                      className={cn(
                        'block rounded-full px-3.5 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 hover:bg-content/10',
                        current ? 'bg-content/10 text-content' : 'text-content/70',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span
              data-timecode
              aria-hidden="true"
              className="hidden px-2 text-xs tabular-nums tracking-[0.14em] text-content/60 lg:inline"
            >
              00:00:00:00
            </span>
            <SoundToggle />
            <a
              href="#contact"
              data-sound="whoosh"
              className="hidden h-10 items-center gap-2 rounded-full bg-content px-4 text-xs font-semibold uppercase tracking-[0.14em] text-surface transition-colors duration-300 hover:bg-vanilla-soft sm:inline-flex"
            >
              {"Let's Talk"}
              <ArrowUpRight className="size-3.5" />
            </a>
            <button
              type="button"
              data-sound="nav"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
              className="relative flex size-10 items-center justify-center rounded-full border border-content/20 transition-colors duration-300 hover:bg-content/10 md:hidden"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute h-px w-4 bg-content transition-transform duration-300',
                  open ? 'rotate-45' : '-translate-y-[3px]',
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  'absolute h-px w-4 bg-content transition-transform duration-300',
                  open ? '-rotate-45' : 'translate-y-[3px]',
                )}
              />
            </button>
          </div>

          <span
            data-progress
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-7 -bottom-px h-px bg-content"
            style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
          />
        </div>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          'theme-deep fixed inset-0 z-40 flex flex-col overflow-y-auto bg-surface px-5 pb-8 pt-24 text-content transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] md:hidden',
          open
            ? 'opacity-100 [clip-path:inset(0_0_0_0)]'
            : 'pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]',
        )}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {navLinks.map((link, index) => (
              <li key={link.href} className="border-b border-content/15">
                <a
                  href={link.href}
                  data-sound="whoosh"
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-3.5 font-display text-4xl uppercase tracking-tight"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="font-sans text-xs tracking-[0.2em] text-content/50">
                    0{index + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex flex-col gap-4 pt-8">
          <a
            href="#contact"
            data-sound="whoosh"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-full bg-content px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-surface"
          >
            {"Let's Talk"}
            <ArrowUpRight className="size-4" />
          </a>
          <a href={`mailto:${site.email}`} className="text-center text-sm text-content/70">
            {site.email}
          </a>
        </div>
      </div>
    </>
  )
}
