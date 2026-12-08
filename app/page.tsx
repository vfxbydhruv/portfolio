import { About } from '@/components/portfolio/about'
import { Clients } from '@/components/portfolio/clients'
import { Contact } from '@/components/portfolio/contact'
import { Experience } from '@/components/portfolio/experience'
import { Footer } from '@/components/portfolio/footer'
import { Hero } from '@/components/portfolio/hero'
import { Navbar } from '@/components/portfolio/navbar'
import { Process } from '@/components/portfolio/process'
import { Services } from '@/components/portfolio/services'
import { Stats } from '@/components/portfolio/stats'
import { Toolkit } from '@/components/portfolio/toolkit'
import { Work } from '@/components/portfolio/work'
import { site } from '@/lib/site'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  telephone: '+917275600222',
  url: site.portfolio,
  sameAs: [site.instagram],
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  knowsAbout: ['Video Editing', 'Motion Graphics', 'Color Grading', 'Adobe After Effects', 'DaVinci Resolve'],
}

export default function Page() {
  return (
    <>
      <noscript>
        <style>{'.loader{display:none!important}'}</style>
      </noscript>
      <Experience />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-vanilla focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Stats />
        <Toolkit />
        <Services />
        <Work />
        <Process />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
      />
    </>
  )
}
