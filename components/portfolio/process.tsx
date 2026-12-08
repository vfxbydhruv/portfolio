import { processSteps } from '@/lib/site'
import { Headline, SectionLabel } from './primitives'

export function Process() {
  return (
    <section id="process" className="theme-ink bg-surface text-content">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-32">
        <div className="flex flex-col gap-8">
          <SectionLabel>05 / My process</SectionLabel>
          <Headline
            lines={['From raw footage', 'to final frame.']}
            className="text-balance text-[clamp(2.25rem,9.5vw,5.5rem)]"
          />
        </div>

        <div className="relative mt-14 lg:mt-20">
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-content/20 lg:hidden" />
          <span
            aria-hidden="true"
            data-scrub="y"
            className="absolute bottom-0 left-[7px] top-0 w-px bg-content lg:hidden"
          />
          <span aria-hidden="true" className="absolute inset-x-0 top-[7px] hidden h-px bg-content/20 lg:block" />
          <span
            aria-hidden="true"
            data-scrub="x"
            className="absolute inset-x-0 top-[7px] hidden h-px bg-content lg:block"
          />

          <ol className="relative grid gap-12 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, index) => (
              <li key={step.title} data-reveal className="relative flex flex-col gap-3 pl-10 lg:pl-0 lg:pt-12">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 size-[15px] rotate-45 border border-content bg-surface"
                />
                <p className="text-xs font-medium tabular-nums tracking-[0.22em] text-content/70">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display text-2xl uppercase leading-none tracking-tight">{step.title}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-content/75">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
