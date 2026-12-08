import { site } from '@/lib/site'
import { ArrowUp } from './vectors'

const socials = [
  { label: 'Instagram', href: site.instagram, external: true },
  { label: 'WhatsApp', href: site.whatsapp, external: true },
  { label: 'Email', href: `mailto:${site.email}`, external: false },
]

export function Footer() {
  return (
    <footer className="theme-deep bg-surface text-content">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pb-10 pt-16 md:px-8 lg:pt-24">
        <div className="flex flex-col gap-5">
          <p className="font-display text-[clamp(2.5rem,11vw,8.5rem)] uppercase leading-[0.88] tracking-[-0.02em]">
            Dhruv Dubey.
          </p>
          <p className="max-w-md text-base leading-relaxed text-content/75">
            Independent Video Editor &amp; Motion Graphics Artist.
          </p>
        </div>

        <div className="flex flex-col gap-6 border-t border-content/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Social">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium uppercase tracking-[0.16em]">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="underline decoration-content/30 underline-offset-4 transition-colors duration-300 hover:decoration-content"
                  >
                    {social.label}
                    {social.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#home"
            data-magnetic
            data-sound="whoosh"
            className="group inline-flex items-center gap-3 self-start rounded-full border border-content/40 px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-content hover:text-surface sm:self-auto"
          >
            Back to top
            <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="flex flex-col gap-2 text-sm text-content/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Dhruv Dubey. All Rights Reserved.</p>
          <p>Designed with intention. Edited with precision.</p>
        </div>
      </div>
    </footer>
  )
}
