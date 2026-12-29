import { ExternalLink } from 'lucide'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { primaryButtonClass } from '@/components/button-class'
import { Icon } from '@/components/icon'
import { PageTitle } from '@/components/page-title'
import { apps, type App } from '@/data/projects'
import { getDictionary } from '@/dictionaries'
import type { Locale } from '@/lib/i18n'
import { TechnologyList } from './technology-list'

function AppCard({ app, locale }: { app: App; locale: Locale }) {
  const text = getDictionary(locale).apps

  return (
    <article
      style={{ '--brand': app.brandColor } as CSSProperties}
      className='group grid h-full overflow-hidden rounded-2xl border border-zinc-200 bg-linear-to-br from-(--brand)/25 to-(--brand)/5 sm:grid-cols-2 dark:border-zinc-800'
    >
      <div className='flex flex-col items-start justify-center gap-5 p-6 lg:p-10'>
        <div className='flex items-center gap-3'>
          <Image src={app.logo} alt='' sizes='48px' className='size-12 rounded-xl' />
          <h3 className='text-2xl font-bold text-black dark:text-white'>{app.title}</h3>
        </div>
        <p className='text-lg leading-relaxed text-zinc-700 dark:text-zinc-300'>{app.description[locale]}</p>
        <TechnologyList technologies={app.technologies} locale={locale} />
        <a
          href={app.url}
          target='_blank'
          rel='noopener noreferrer'
          className={primaryButtonClass}
        >
          {text.visit(app.title)}
          <Icon icon={ExternalLink} size={18} />
        </a>
      </div>

      {/* O celular passa da borda de baixo de propósito: aparece só a parte de cima da tela */}
      <div className='relative h-72 sm:h-96 sm:group-odd/item:order-first'>
        <Image
          src={app.image}
          alt={text.imageAlt(app.title)}
          sizes='240px'
          className='absolute top-6 left-1/2 w-52 -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-2 sm:top-10 sm:w-60'
        />
      </div>
    </article>
  )
}

export function Apps({ locale }: { locale: Locale }) {
  return (
    <section id='apps-section' className='flex w-full flex-col gap-3 px-6 py-4 pt-24 lg:px-[20%]'>
      <PageTitle as='h2'>{getDictionary(locale).apps.title}</PageTitle>
      <ul className='flex flex-col gap-6'>
        {apps.map((app) => (
          <li key={app.title} className='group/item'>
            <AppCard app={app} locale={locale} />
          </li>
        ))}
      </ul>
    </section>
  )
}
