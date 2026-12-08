import { services } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Headline, SectionLabel } from './primitives'
import { ArrowUpRight, ServiceIcon } from './vectors'

export function Services() {
  return (
    <section id="services" className="theme-ink bg-surface text-content">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-32">
        <div className="flex flex-col gap-8">
          <SectionLabel>03 / What I do</SectionLabel>
          <Headline lines={['Creative', 'services.']} className="text-[clamp(2.5rem,11vw,6.5rem)]" />
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-6">
          {services.map((service, index) => (
            <li key={service.title} data-reveal className={cn('flex', service.span)}>
              <a
                href="#contact"
                data-sound="whoosh"
                className="group flex min-h-60 w-full flex-col justify-between gap-12 border border-content/25 p-6 transition-colors duration-300 hover:bg-content hover:text-surface"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-medium tabular-nums tracking-[0.22em]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <ServiceIcon
                    name={service.icon}
                    className="size-12 transition-transform duration-300 group-hover:-translate-y-1"
                  />
                </div>
                <div className="flex items-end justify-between gap-5">
                  <div className="flex min-w-0 flex-col gap-3">
                    <h3 className="text-balance font-display text-xl uppercase leading-tight tracking-tight md:text-2xl">
                      {service.title}
                    </h3>
                    <p className="max-w-sm text-sm leading-relaxed opacity-75">{service.description}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full border border-current transition-transform duration-300 group-hover:rotate-45"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <span className="sr-only">Start a project</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
