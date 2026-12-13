'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { playClick, playSound, restoreSoundPreference, unlockSound } from '@/lib/sound'
import { Monogram } from './vectors'

const pad = (value: number) => String(value).padStart(2, '0')

function toTimecode(progress: number) {
  const frames = Math.round(progress * 24 * 90)
  const seconds = Math.floor(frames / 24)
  return `00:${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}:${pad(frames % 24)}`
}

export function Experience() {
  const loaderRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    restoreSoundPreference()

    const sections = Array.from(document.querySelectorAll('main > section'))
    const currentSection = () => {
      const readingLine = window.innerHeight * 0.45
      return sections.find((section) => section.getBoundingClientRect().bottom > readingLine)
        ?? sections[sections.length - 1]
    }
    let section = currentSection()
    let lastTick = -Infinity
    let lastGear = -Infinity
    let lastWhoosh = -Infinity
    let lastTickY = window.scrollY
    let frame = 0

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame((now) => {
        frame = 0
        const nextSection = currentSection()
        const y = window.scrollY
        if (nextSection !== section) {
          section = nextSection
          if (playSound('whoosh')) {
            lastWhoosh = now
            lastTickY = y
            return
          }
        }
        if (now - lastTick >= 120 && now - lastWhoosh >= 340 && Math.abs(y - lastTickY) >= 28) {
          if (playSound('tick')) {
            lastTick = now
            if (now - lastGear >= 420) {
              playSound('gear')
              lastGear = now
            }
          }
          lastTickY = y
        }
      })
    }

    const onResize = () => {
      section = currentSection()
      lastTickY = window.scrollY
    }
    const onGesture = (event: Event) => {
      if (event.isTrusted) void unlockSound()
    }
    const onClick = (event: MouseEvent) => {
      if (!event.isTrusted) return
      const target = (event.target as Element | null)?.closest('a[href], button')
      if (!target) onGesture(event)
      else if (!target.matches('[data-sound="none"], :disabled, [aria-disabled="true"]')) playClick()
    }
    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const target = (event.target as Element | null)?.closest('[data-sound-hover]')
      if (target && !target.contains(event.relatedTarget as Node | null)) playSound('hover')
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('pointerup', onGesture, { passive: true })
    document.addEventListener('keydown', onGesture)
    document.addEventListener('click', onClick)
    document.addEventListener('pointerover', onOver)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('pointerup', onGesture)
      document.removeEventListener('keydown', onGesture)
      document.removeEventListener('click', onClick)
      document.removeEventListener('pointerover', onOver)
    }
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const loader = loaderRef.current
    const counter = counterRef.current
    const cleanups: Array<() => void> = []

    const ctx = gsap.context(() => {
      const progressBars = gsap.utils.toArray<HTMLElement>('[data-progress]')
      const timecodes = gsap.utils.toArray<HTMLElement>('[data-timecode]')
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          gsap.set(progressBars, { scaleX: self.progress })
          const timecode = toTimecode(self.progress)
          timecodes.forEach((element) => {
            element.textContent = timecode
          })
        },
      })

      if (reduceMotion) {
        gsap.set(loader, { display: 'none' })
        return
      }

      gsap.set('[data-reveal]', { autoAlpha: 0, y: 32 })
      gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 24 })
      gsap.set('[data-line]', { yPercent: 115 })
      gsap.set('[data-mask="up"]', { clipPath: 'inset(100% 0% 0% 0%)' })
      gsap.set('[data-mask="circle"], [data-hero-portrait]', { clipPath: 'circle(0% at 50% 50%)' })
      gsap.utils
        .toArray<SVGGeometryElement>('[data-draw], [data-hero-draw], [data-loader-draw]')
        .forEach((shape) => {
          const length = shape.getTotalLength()
          gsap.set(shape, { strokeDasharray: length, strokeDashoffset: length })
        })

      const intro = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      intro
        .to('[data-hero-lines] [data-line]', { yPercent: 0, duration: 0.9, stagger: 0.1 }, 0)
        .to(
          '[data-hero-portrait]',
          { clipPath: 'circle(75% at 50% 50%)', duration: 1.2, ease: 'power3.inOut' },
          0.05,
        )
        .fromTo('[data-hero-portrait] img', { scale: 1.3 }, { scale: 1.04, duration: 1.5 }, 0.05)
        .to(
          '[data-hero-draw]',
          { strokeDashoffset: 0, duration: 1.5, stagger: 0.15, ease: 'power2.inOut' },
          0.15,
        )
        .to('[data-hero-fade]', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06 }, 0.3)

      const loading = { value: 0 }
      gsap
        .timeline({ onComplete: () => gsap.set(loader, { display: 'none' }) })
        .to(
          loading,
          {
            value: 100,
            duration: 0.95,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counter) counter.textContent = String(Math.round(loading.value))
            },
          },
          0,
        )
        .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.95, ease: 'power2.inOut' }, 0)
        .to('[data-loader-draw]', { strokeDashoffset: 0, duration: 0.8, stagger: 0.1, ease: 'power2.inOut' }, 0)
        .to(loader, { yPercent: -100, duration: 0.45, ease: 'power3.inOut' }, 1)
        .add(() => {
          intro.play()
        }, 1.12)

      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08,
            overwrite: true,
          }),
      })

      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((headline) => {
        gsap.to(headline.querySelectorAll('[data-line]'), {
          yPercent: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: headline, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-mask]').forEach((element) => {
        gsap.to(element, {
          clipPath: element.dataset.mask === 'circle' ? 'circle(75% at 50% 50%)' : 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray<SVGGeometryElement>('[data-draw]').forEach((shape) => {
        gsap.to(shape, {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: shape.closest('svg'), start: 'top 85%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((element) => {
        const state = { value: Number(element.dataset.from ?? 0) }
        element.textContent = String(state.value)
        gsap.to(state, {
          value: Number(element.dataset.count),
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            element.textContent = String(Math.round(state.value))
          },
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        const amount = Number(element.dataset.parallax) || 32
        gsap.fromTo(
          element,
          { y: -amount },
          {
            y: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: element.closest('section') ?? element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-scrub]').forEach((line) => {
        const horizontal = line.dataset.scrub === 'x'
        gsap.fromTo(
          line,
          horizontal ? { scaleX: 0 } : { scaleY: 0 },
          {
            ...(horizontal ? { scaleX: 1 } : { scaleY: 1 }),
            transformOrigin: horizontal ? 'left center' : 'center top',
            ease: 'none',
            scrollTrigger: {
              trigger: line.parentElement,
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.4,
            },
          },
        )
      })

      if (finePointer) {
        gsap.utils.toArray<HTMLElement>('[data-magnetic]').forEach((element) => {
          const moveX = gsap.quickTo(element, 'x', { duration: 0.35, ease: 'power3.out' })
          const moveY = gsap.quickTo(element, 'y', { duration: 0.35, ease: 'power3.out' })
          const onMove = (event: PointerEvent) => {
            const rect = element.getBoundingClientRect()
            moveX((event.clientX - (rect.left + rect.width / 2)) * 0.28)
            moveY((event.clientY - (rect.top + rect.height / 2)) * 0.28)
          }
          const onLeave = () => {
            moveX(0)
            moveY(0)
          }
          element.addEventListener('pointermove', onMove)
          element.addEventListener('pointerleave', onLeave)
          cleanups.push(() => {
            element.removeEventListener('pointermove', onMove)
            element.removeEventListener('pointerleave', onLeave)
          })
        })

        const ring = cursorRef.current
        if (ring) {
          gsap.set(ring, { xPercent: -50, yPercent: -50 })
          const ringX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' })
          const ringY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' })
          let visible = false
          const onPointerMove = (event: PointerEvent) => {
            ringX(event.clientX)
            ringY(event.clientY)
            if (!visible) {
              visible = true
              gsap.to(ring, { opacity: 1, duration: 0.25 })
            }
            const interactive = (event.target as Element | null)?.closest('[data-cursor], a, button')
            ring.dataset.mode = interactive ? (interactive.getAttribute('data-cursor') ?? 'link') : 'default'
          }
          const onPointerOut = (event: PointerEvent) => {
            if (event.relatedTarget) return
            visible = false
            gsap.to(ring, { opacity: 0, duration: 0.25 })
          }
          window.addEventListener('pointermove', onPointerMove, { passive: true })
          document.addEventListener('pointerout', onPointerOut)
          cleanups.push(() => {
            window.removeEventListener('pointermove', onPointerMove)
            document.removeEventListener('pointerout', onPointerOut)
          })
        }
      }
    })

    const refresh = () => ScrollTrigger.refresh()
    void document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    cleanups.push(() => window.removeEventListener('load', refresh))

    return () => {
      cleanups.forEach((cleanup) => cleanup())
      ctx.revert()
    }
  }, [])

  return (
    <>
      <div
        ref={loaderRef}
        aria-hidden="true"
        className="loader theme-deep fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-surface text-content"
      >
        <Monogram outline className="h-14 w-auto" />
        <div className="flex w-48 flex-col gap-3">
          <div className="h-px w-full bg-content/20">
            <div ref={barRef} className="h-full bg-content" style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }} />
          </div>
          <div className="flex justify-between text-xs tabular-nums uppercase tracking-[0.24em]">
            <span>Loading</span>
            <span>
              <span ref={counterRef}>0</span>%
            </span>
          </div>
        </div>
      </div>
      <div ref={cursorRef} aria-hidden="true" className="cursor-ring">
        <span>Play</span>
      </div>
    </>
  )
}
