import { projects } from '@/lib/site'
import { Headline, SectionLabel } from './primitives'
import { ArrowUpRight, PlayGlyph, ProjectArt } from './vectors'

export function Work() {
  return (
    <section id="work" className="theme-vanilla bg-surface text-content">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-32">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-8">
            <SectionLabel>04 / Selected work</SectionLabel>
            <Headline lines={['Made to', 'move.']} className="text-[clamp(3rem,14vw,8rem)]" />
          </div>
          <p data-reveal className="max-w-sm text-pretty text-base leading-relaxed text-content/80 lg:pb-3">
            A selection of my creative work across video editing, motion graphics, documentary storytelling, and
            brand content.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, '0')
            return (
              <li key={project.href} data-reveal>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="play"
                  data-sound-hover
                  className="group flex items-start gap-5 sm:flex-col"
                >
                  <div
                    data-mask="up"
                    className="theme-ink relative aspect-[9/16] w-2/5 shrink-0 overflow-hidden bg-surface text-content sm:w-full"
                  >
                    <ProjectArt
                      name={project.art}
                      className="absolute inset-0 size-full transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-3 top-3 flex items-center justify-between text-xs uppercase tracking-[0.2em]"
                    >
                      <span className="tabular-nums">{number}</span>
                      <span className="text-content/70">Reel</span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-content bg-surface transition-transform duration-300 group-hover:scale-110"
                    >
                      <span className="absolute inset-0 animate-ping-soft rounded-full border border-content" />
                      <PlayGlyph className="relative size-4" />
                    </span>
                    <div aria-hidden="true" className="ruler absolute inset-x-3 bottom-3 h-1.5 text-content/50" />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-4 sm:w-full">
                    <div className="flex flex-col gap-2">
                      <p className="text-xs font-medium uppercase tracking-[0.22em] text-content/70">
                        Project {number}
                      </p>
                      <h3 className="text-balance font-display text-xl uppercase leading-tight tracking-tight">
                        {project.title}
                      </h3>
                    </div>
                    <dl className="flex flex-col text-sm">
                      {[
                        ['Category', project.category],
                        ['Client', project.client],
                        ['Contribution', project.contribution],
                        ['Software', project.software],
                      ].map(([term, detail]) => (
                        <div key={term} className="flex flex-col gap-0.5 border-t border-content/20 py-2">
                          <dt className="text-xs uppercase tracking-[0.18em] text-content/60">{term}</dt>
                          <dd className="leading-snug">{detail}</dd>
                        </div>
                      ))}
                    </dl>
                    <span className="inline-flex items-center gap-2 border-t border-content pt-3 text-sm font-semibold uppercase tracking-[0.14em]">
                      Watch project
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      <span className="sr-only">on Instagram (opens in a new tab)</span>
                    </span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
