import Image from 'next/image'
import { approach } from '@/lib/site'
import { Headline, SectionLabel } from './primitives'

const cropMarks = [
  '-left-2 -top-2 border-l border-t',
  '-right-2 -top-2 border-r border-t',
  '-bottom-2 -left-2 border-b border-l',
  '-bottom-2 -right-2 border-b border-r',
]

export function About() {
  return (
    <section id="about" className="theme-vanilla relative overflow-hidden bg-surface text-content">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-32">
        <div className="flex flex-col gap-8 lg:order-2 lg:col-span-7">
          <SectionLabel>01 / About me</SectionLabel>
          <Headline
            lines={['I turn ideas into', 'moving visuals.']}
            className="text-balance text-[clamp(2.25rem,9.5vw,4.75rem)]"
          />
          <div className="flex max-w-xl flex-col gap-5 text-base leading-relaxed md:text-lg">
            <p data-reveal>
              {"Hi, I'm Dhruv Dubey, an independent video editor and motion graphics artist working with creators, businesses, and brands."}
            </p>
            <p data-reveal className="text-content/80">
              Since 2023, I have been transforming raw footage into engaging visual experiences through creative
              editing, cinematic storytelling, motion graphics, and thoughtful design.
            </p>
            <p data-reveal className="text-content/80">
              My approach focuses on storytelling, emotion, timing, visual clarity, and audience retention. I aim
              to make every frame purposeful and every project visually memorable.
            </p>
          </div>
          <ul data-reveal aria-label="My approach" className="flex flex-wrap gap-2">
            {approach.map((item) => (
              <li
                key={item}
                className="rounded-full border border-content/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <figure data-reveal className="relative mx-auto w-full max-w-md border border-content p-5 lg:order-1 lg:col-span-5 lg:max-w-none">
          {cropMarks.map((position) => (
            <span key={position} aria-hidden="true" className={`absolute size-4 border-content ${position}`} />
          ))}
          <div
            aria-hidden="true"
            className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.22em]"
          >
            <span>Fig. 02</span>
            <span>Portrait</span>
          </div>
          <div className="relative aspect-square">
            <div data-mask="circle" className="absolute inset-0 overflow-hidden rounded-full bg-ink-deep">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH}/images/dhruv-about.webp`}
                alt="Dhruv Dubey in a black blazer, photographed in a modern indoor setting"
                fill
                sizes="(min-width: 1024px) 420px, 85vw"
                className="scale-[1.05] object-cover"
              />
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              fill="none"
              stroke="currentColor"
              className="pointer-events-none absolute inset-0 size-full overflow-visible"
            >
              <circle data-draw cx="200" cy="200" r="199" />
              <path data-draw d="M318 372C352 330 392 352 408 300" />
              <path d="M318 372 344 338M408 300 380 332" strokeDasharray="2 4" />
              <circle cx="344" cy="338" r="3" />
              <circle cx="380" cy="332" r="3" />
              <path d="M318 365l7 7-7 7-7-7zM408 293l7 7-7 7-7-7z" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <figcaption className="mt-5 flex items-center justify-between border-t border-content/25 pt-4 text-xs uppercase tracking-[0.22em]">
            <span>Dhruv Dubey</span>
            <span>India</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
