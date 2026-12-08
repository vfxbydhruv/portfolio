import { tools } from '@/lib/site'
import { AfterEffectsMark, DaVinciResolveMark } from './brand-marks'
import { Headline, SectionLabel } from './primitives'
import { Diamond } from './vectors'

const marks = {
  'after-effects': AfterEffectsMark,
  'davinci-resolve': DaVinciResolveMark,
}

const layers = [
  { left: '0%', width: '62%', keys: ['0%', '100%'] },
  { left: '18%', width: '70%', keys: ['0%', '45%', '100%'] },
  { left: '38%', width: '50%', keys: ['0%', '100%'] },
]

function GraphEditor() {
  return (
    <div
      data-reveal
      aria-hidden="true"
      className="theme-ink flex flex-col justify-between gap-6 bg-surface p-6 text-content md:col-span-2 md:p-8 lg:col-span-1"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em]">
        <span>Graph editor</span>
        <span className="text-content/60">Ease in-out</span>
      </div>
      <svg viewBox="0 0 400 220" fill="none" stroke="currentColor" className="w-full overflow-visible">
        <path d="M20 20h360M20 80h360M20 140h360M20 200h360M110 20v180M200 20v180M290 20v180" strokeOpacity="0.15" />
        <path d="M20 200h150M380 20H230" strokeOpacity="0.6" strokeDasharray="2 4" />
        <path data-draw d="M20 200C170 200 230 20 380 20" strokeWidth="2" />
        <circle cx="170" cy="200" r="4" />
        <circle cx="230" cy="20" r="4" />
        <path d="M20 192l8 8-8 8-8-8zM380 12l8 8-8 8-8-8z" fill="currentColor" stroke="none" />
      </svg>
      <div className="flex flex-col gap-3">
        {layers.map((layer) => (
          <div key={layer.left} className="relative h-2 bg-content/15">
            <div className="absolute inset-y-0 bg-content/50" style={{ left: layer.left, width: layer.width }}>
              {layer.keys.map((key) => (
                <span
                  key={key}
                  className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-content"
                  style={{ left: key }}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="ruler mt-1 h-1.5 opacity-40" />
      </div>
    </div>
  )
}

export function Toolkit() {
  return (
    <section id="toolkit" className="theme-vanilla bg-surface text-content">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-32">
        <div className="flex flex-col gap-8">
          <SectionLabel>02 / Creative toolkit</SectionLabel>
          <Headline
            lines={['Tools behind', 'the creativity.']}
            className="text-balance text-[clamp(2.25rem,9.5vw,5.5rem)]"
          />
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {tools.map((tool) => {
            const Mark = marks[tool.id]
            return (
              <article key={tool.id} data-reveal className="flex flex-col gap-8 border border-content p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <Mark className="size-16" />
                  <span className="text-xs font-medium uppercase tracking-[0.22em] text-content/70">
                    {tool.role}
                  </span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-tight tracking-tight">{tool.name}</h3>
                <ul className="flex flex-col">
                  {tool.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-center gap-3 border-t border-content/20 py-3 text-base"
                    >
                      <Diamond className="size-2 shrink-0" />
                      {capability}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
          <GraphEditor />
        </div>
      </div>
    </section>
  )
}
