import Image from 'next/image'
import profile from '@/assets/images/profile.webp'
import { JsonLd } from '@/components/json-ld'
import { LinkCard } from '@/components/link-card'
import { linkSections } from '@/data/links'
import { pageMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'
import { breadcrumbJsonLd } from '@/lib/structured-data'

export const metadata = pageMetadata({
  title: 'Links',
  description: 'Redes sociais, aplicativos e contato de Pedro Luca Prates.',
  path: '/links/',
})

export default function LinksPage() {
  return (
    <div className='mb-16 flex w-full flex-col gap-10 px-6 py-4 pt-24 lg:px-[20%]'>
      <JsonLd data={breadcrumbJsonLd('Links', '/links')} />
      {/* Quem chega pela bio das redes pode não ter passado pela home: a página se apresenta sozinha */}
      <div className='flex items-center gap-5'>
        <Image src={profile} alt='' sizes='96px' loading='eager' className='size-20 shrink-0 lg:size-24' />
        <div>
          <h1 className='text-3xl leading-tight font-bold text-black lg:text-4xl dark:text-white'>{site.name}</h1>
          <p className='mt-1 text-zinc-600 dark:text-zinc-400'>{site.jobTitle}</p>
        </div>
      </div>

      {linkSections.map(({ title, links }) => (
        <section key={title}>
          <h2 className='mb-4 text-xl font-semibold'>{title}</h2>
          <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${links.length === 3 ? 'lg:grid-cols-3' : ''}`}>
            {links.map((link) => (
              <li key={link.label}>
                <LinkCard {...link} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
