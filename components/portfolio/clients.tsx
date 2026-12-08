import { clientTypes } from '@/lib/site'
import { Headline, SectionLabel } from './primitives'
import { ClientIcon } from './vectors'

export function Clients() {
  return (
    <section id="clients" className="theme-vanilla bg-surface text-content">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-32">
        <div className="flex flex-col gap-8">
          <SectionLabel>06 / Who I work with</SectionLabel>
          <Headline
            lines={['Built for', 'creative people.']}
            className="text-balance text-[clamp(2.25rem,9.5vw,5.5rem)]"
          />
        </div>

        <ul className="mt-12 grid grid-cols-2 border-l border-t border-content/30 lg:mt-16 lg:grid-cols-3">
          {clientTypes.map((client) => (
            <li
              key={client.title}
              data-reveal
              className="group flex min-h-44 flex-col justify-between gap-8 border-b border-r border-content/30 p-4 transition-colors duration-300 hover:bg-content hover:text-surface md:min-h-56 md:p-8"
            >
              <ClientIcon
                name={client.icon}
                className="size-12 transition-transform duration-300 group-hover:-translate-y-1 md:size-16"
              />
              <h3 className="break-words font-display text-sm uppercase leading-tight tracking-tight md:text-xl">
                {client.title}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
