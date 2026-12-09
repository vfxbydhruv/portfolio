import Image from 'next/image'
import { marqueeItems } from '@/lib/site'
import { CtaLink, Headline } from './primitives'
import { Diamond } from './vectors'

const keyframes = ['18%', '47%', '79%']

function HeroPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center">
      <div className="relative aspect-square">
        <svg
          data-parallax="20"
          aria-hidden="true"
          viewBox="0 0 400 400"
          fill="none"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          <circle cx="200" cy="200" r="207" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="2 7" />
          <ellipse
            data-hero-draw
            cx="200"
            cy="200"
            rx="232"
            ry="92"
            transform="rotate(-22 200 200)"
            stroke="currentColor"
            strokeOpacity="0.6"
          />
          <ellipse
            data-hero-draw
            cx="200"
            cy="200"
            rx="226"
            ry="150"
            transform="rotate(38 200 200)"
            stroke="currentColor"
            strokeOpacity="0.3"
          />
          <path d="M200 -22v18M200 404v18M-22 200h18M404 200h18" stroke="currentColor" strokeOpacity="0.6" />
          <path d="M415 106l7 7-7 7-7-7zM-15 280l7 7-7 7-7-7z" fill="currentColor" />
          <g className="animate-orbit" style={{ transformOrigin: '200px 200px' }}>
            <path d="M200 -15l8 8-8 8-8-8z" fill="currentColor" />
          </g>
        </svg>

        <div
          data-hero-fade
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3%] rounded-full border border-content"
        />

        <div data-hero-portrait className="absolute inset-[7%] overflow-hidden rounded-full bg-ink-deep">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH}/images/dhruv-hero.webp`}
            alt="Dhruv Dubey in a black blazer, resting his chin on his hand and wearing a silver wristwatch"
            fill
            priority
            sizes="(min-width: 1024px) 420px, 85vw"
            className="scale-[1.04] object-cover"
          />
        </div>

        <span
          data-hero-fade
          aria-hidden="true"
          className="absolute left-0 top-0 text-xs uppercase tracking-[0.22em] text-content/70"
        >
          Fig. 01
        </span>
        <span
          data-hero-fade
          aria-hidden="true"
          className="absolute bottom-0 right-0 text-xs uppercase tracking-[0.22em] text-content/70"
        >
          Since 2023
        </span>
      </div>

      <div
        data-hero-fade
        aria-hidden="true"
        className="mt-10 flex items-center gap-3 text-xs tabular-nums tracking-[0.18em] text-content/60"
      >
        <span>00:00</span>
        <div className="relative h-6 flex-1 overflow-hidden">
          <div className="ruler absolute inset-x-0 bottom-0 h-1.5 text-content/40" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-content/25" />
          {keyframes.map((left) => (
            <span
              key={left}
              className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-content bg-surface"
              style={{ left }}
            />
          ))}
          <div className="absolute inset-0 animate-playhead">
            <span className="absolute inset-y-0 left-0 w-px bg-content" />
          </div>
        </div>
        <span>00:15</span>
      </div>
    </div>
  )
}

function Marquee() {
  return (
    <div aria-hidden="true" className="relative flex overflow-hidden border-y border-content/20 py-4">
      {[0, 1].map((track) => (
        <ul key={track} className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-8 pr-8">
          {marqueeItems.map((item) => (
            <li key={item} className="flex items-center gap-8 whitespace-nowrap font-display text-lg uppercase md:text-2xl">
              {item}
              <Diamond className="size-2.5" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

export function Hero() {
  return (
    <section id="home" className="theme-ink relative overflow-hidden bg-surface text-content">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 text-content/[0.06]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 pb-12 pt-28 md:px-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-8 lg:pb-16 lg:pt-40">
        <div className="flex flex-col gap-5 lg:col-span-7 lg:row-start-1 lg:self-end">
          <p
            data-hero-fade
            className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-content/80"
          >
            <span aria-hidden="true" className="h-px w-8 bg-content/60" />
            Independent Creative — India
          </p>
          <Headline
            as="h1"
            hero
            lines={['Dhruv', 'Dubey.']}
            className="text-[clamp(4rem,20vw,9.5rem)] leading-[0.86] lg:text-[clamp(6rem,11.5vw,9.5rem)]"
          />
        </div>

        <HeroPortrait />

        <div className="flex flex-col gap-6 lg:col-span-7 lg:row-start-2 lg:self-start">
          <p data-hero-fade className="font-display text-xl uppercase leading-tight tracking-tight sm:text-2xl lg:text-3xl">
            Video Editor &amp;
            <br />
            Motion Graphics Artist
          </p>
          <p data-hero-fade className="max-w-md text-pretty text-base leading-relaxed text-content/75">
            Turning raw footage into compelling visual stories through creative editing, motion design, and
            cinematic storytelling.
          </p>
          <p
            data-hero-fade
            className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em]"
          >
            <span aria-hidden="true" className="relative flex size-2 shrink-0">
              <span className="absolute inset-0 animate-ping-soft rounded-full bg-content" />
              <span className="relative size-2 rounded-full bg-content" />
            </span>
            Available for Freelance &amp; Full-time
          </p>
          <div data-hero-fade className="flex flex-wrap gap-3">
            <CtaLink href="#work" sound="whoosh">
              View My Work
            </CtaLink>
            <CtaLink href="#contact" variant="outline" sound="whoosh">
              {"Let's Talk"}
            </CtaLink>
          </div>
        </div>
      </div>

      <div data-hero-fade className="relative mx-auto flex max-w-6xl items-center gap-4 px-5 pb-8 md:px-8">
        <a
          href="#about"
          data-sound="whoosh"
          className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em]"
        >
          <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-content/25">
            <span className="absolute inset-x-0 top-0 h-3 animate-scroll-hint bg-content" />
          </span>
          Scroll
        </a>
        <div aria-hidden="true" className="ruler h-2 flex-1 text-content/30" />
        <span className="text-xs uppercase tracking-[0.2em] text-content/70">Working worldwide</span>
      </div>

      <Marquee />
    </section>
  )
}
