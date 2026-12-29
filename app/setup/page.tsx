import { JsonLd } from '@/components/json-ld'
import { PageTitle } from '@/components/page-title'
import { ScrollToTopButton } from '@/components/scroll-to-top'
import { SetupCard } from '@/components/setup-card'
import { setupSections } from '@/data/setup'
import { pageMetadata } from '@/lib/metadata'
import { breadcrumbJsonLd } from '@/lib/structured-data'

export const metadata = pageMetadata({
  title: 'Setup',
  description:
    'Os equipamentos, ferramentas, livros e newsletters que Pedro Luca Prates usa no dia a dia como desenvolvedor.',
  path: '/setup/',
})

export default function SetupPage() {
  return (
    <div className='mb-16 flex w-full flex-col gap-3 px-6 py-4 pt-24 lg:px-[20%]'>
      <JsonLd data={breadcrumbJsonLd('Setup', '/setup')} />
      <PageTitle>Setup</PageTitle>
      <nav aria-label='Seções do setup' className='mb-8 flex flex-wrap gap-2 lg:gap-3'>
        {setupSections.map(({ id, title }) => (
          <a
            key={id}
            href={`#${id}`}
            className='rounded-full bg-blue-500/10 px-4 py-2 text-blue-700 transition-colors hover:bg-blue-500/20 dark:text-blue-400'
          >
            {title}
          </a>
        ))}
      </nav>
      <div className='flex flex-col gap-14 lg:gap-20'>
        {setupSections.map(({ id, title, compact, items }) => (
          // scroll-mt para o título não ficar atrás do header fixo ao clicar nos atalhos
          <section key={id} id={id} className='scroll-mt-20'>
            <h2 className='mb-4 text-xl font-semibold'>{title}</h2>
            <ul className={`grid gap-3 lg:gap-4 ${compact ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-2 lg:grid-cols-3'}`}>
              {items.map((item) => (
                <li key={item.name}>
                  <SetupCard {...item} compact={compact} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <ScrollToTopButton />
    </div>
  )
}
