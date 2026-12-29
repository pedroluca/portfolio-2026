import { JsonLd } from '@/components/json-ld'
import { ScrollToTopButton } from '@/components/scroll-to-top'
import { getDictionary } from '@/dictionaries'
import type { Locale } from '@/lib/i18n'
import { homeJsonLd } from '@/lib/structured-data'
import { About } from './about'
import { Apps } from './apps'
import { Contact } from './contact'
import { Hero } from './hero'
import { Projects } from './projects'

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd data={homeJsonLd(locale)} />
      <Hero locale={locale} />
      {/* "Projetos" no menu leva ao início deste bloco, que começa pelos aplicativos */}
      <div id='projects-section'>
        <Apps locale={locale} />
        <Projects locale={locale} />
      </div>
      <About locale={locale} />
      <Contact locale={locale} />
      <ScrollToTopButton label={getDictionary(locale).scrollToTop} />
    </>
  )
}
