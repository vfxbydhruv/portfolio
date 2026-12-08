import { stats } from '@/lib/site'
import { StatIcon } from './vectors'

export function Stats() {
  return (
    <section aria-label="Experience in numbers" className="theme-ink bg-surface text-content">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 lg:py-24">
        <ul className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <li
              key={stat.label}
              data-reveal
              className="group flex min-h-56 flex-col justify-between gap-10 border border-content/25 p-6 transition-colors duration-300 hover:bg-content hover:text-surface lg:min-h-64"
            >
              <div className="flex items-start justify-between gap-4">
                <span aria-hidden="true" className="text-xs font-medium uppercase tracking-[0.22em]">
                  {stat.label}
                </span>
                <StatIcon
                  name={stat.icon}
                  className="size-9 shrink-0 transition-transform duration-300 group-hover:-translate-y-1"
                />
              </div>
              <div className="flex flex-col gap-4">
                <p className="font-display text-7xl leading-none tracking-tight md:text-5xl lg:text-7xl xl:text-8xl">
                  <span aria-hidden="true">
                    <span data-count={stat.value} data-from={stat.from}>
                      {stat.value}
                    </span>
                    {stat.suffix}
                  </span>
                  <span className="sr-only">
                    {stat.label}: {stat.value}
                    {stat.suffix}
                  </span>
                </p>
                <div aria-hidden="true" className="ruler h-1.5 opacity-40" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
