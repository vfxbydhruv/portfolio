import { site } from '@/lib/site'
import { ContactForm } from './contact-form'
import { CopyEmailButton } from './copy-email-button'
import { Headline, SectionLabel } from './primitives'
import { ArrowUpRight, Starburst } from './vectors'

const tileClass =
  'group flex items-center justify-between gap-4 border border-content/25 px-5 py-5 text-left text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-content hover:text-surface'

const arrowClass =
  'size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'

export function Contact() {
  return (
    <section id="contact" className="theme-ink relative overflow-hidden bg-surface text-content">
      <Starburst
        data-parallax="48"
        className="pointer-events-none absolute -right-24 top-10 size-72 text-content/25 md:-right-16 md:size-[26rem]"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-32">
        <div className="flex flex-col gap-8">
          <SectionLabel>07 / Get in touch</SectionLabel>
          <Headline
            lines={['Have an idea?', "Let's make it move."]}
            className="text-balance text-[clamp(2.5rem,10.5vw,6.5rem)]"
          />
          <p data-reveal className="max-w-md text-pretty text-base leading-relaxed text-content/80 md:text-lg">
            Available for freelance projects, creative collaborations, and full-time opportunities.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <div data-reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a href={`mailto:${site.email}`} className={tileClass}>
                Email me
                <ArrowUpRight className={arrowClass} />
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className={tileClass}>
                <span>
                  Message on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </span>
                <ArrowUpRight className={arrowClass} />
              </a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={tileClass}>
                <span>
                  Instagram<span className="sr-only"> (opens in a new tab)</span>
                </span>
                <ArrowUpRight className={arrowClass} />
              </a>
              <CopyEmailButton email={site.email} className={tileClass} />
            </div>

            <dl data-reveal className="flex flex-col text-base">
              {[
                { term: 'Name', detail: site.name },
                { term: 'Email', detail: site.email, href: `mailto:${site.email}` },
                { term: 'Phone', detail: site.phoneDisplay, href: site.phoneHref },
                { term: 'Portfolio', detail: 'dhruvdubey.my.canva.site', href: site.portfolio, external: true },
              ].map((row) => (
                <div
                  key={row.term}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-content/20 py-3.5"
                >
                  <dt className="text-xs font-medium uppercase tracking-[0.2em] text-content/60">{row.term}</dt>
                  <dd className="min-w-0 break-words">
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="underline decoration-content/40 underline-offset-4 transition-colors duration-300 hover:decoration-content"
                      >
                        {row.detail}
                        {row.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                      </a>
                    ) : (
                      row.detail
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-reveal className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
