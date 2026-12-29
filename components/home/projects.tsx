import { ExternalLink, MoveRight } from 'lucide'
import Image from 'next/image'
import { Icon } from '@/components/icon'
import { PageTitle } from '@/components/page-title'
import { projects, type Project } from '@/data/projects'
import { getDictionary } from '@/dictionaries'
import type { Locale } from '@/lib/i18n'
import { social } from '@/lib/site'
import { TechnologyList } from './technology-list'

interface ProjectCardProps {
  project: Project
  isFeatured: boolean
  locale: Locale
}

function ProjectCard({ project, isFeatured, locale }: ProjectCardProps) {
  const text = getDictionary(locale).projects
  const title = project.title[locale]

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors dark:border-zinc-800 dark:bg-zinc-900 ${isFeatured ? 'lg:flex-row' : ''} ${project.url ? 'hover:border-blue-500 dark:hover:border-blue-500' : ''}`}
    >
      <div
        className={`shrink-0 overflow-hidden border-b border-zinc-200 dark:border-zinc-800 ${isFeatured ? 'aspect-2/1 lg:w-3/5 lg:border-r lg:border-b-0' : 'aspect-15/8'}`}
      >
        <Image
          src={project.image}
          alt={text.imageAlt(title)}
          sizes='(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw'
          placeholder='blur'
          className={`size-full object-cover object-top-left transition-transform duration-500 ${project.url ? 'group-hover:scale-105' : ''}`}
        />
      </div>

      <div className={`flex flex-1 flex-col gap-3 p-5 ${isFeatured ? 'lg:justify-center' : ''}`}>
        <h3 className='text-lg leading-snug font-semibold text-black dark:text-white'>
          {project.url ? (
            // O link se estica sobre o card inteiro, mas o nome dele continua sendo só o título
            <a
              href={project.url}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-start justify-between gap-3 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-blue-500'
            >
              {title}
              <Icon icon={ExternalLink} size={18} className='mt-0.5 shrink-0 text-zinc-500 dark:text-zinc-400' />
            </a>
          ) : (
            title
          )}
        </h3>
        <p className='text-sm leading-relaxed text-zinc-600 dark:text-zinc-400'>{project.description[locale]}</p>
        <div className={isFeatured ? 'mt-2' : 'mt-auto pt-2'}>
          <TechnologyList technologies={project.technologies} locale={locale} />
        </div>
        {!project.url && <p className='text-xs text-zinc-500 dark:text-zinc-400'>{text.internal}</p>}
      </div>
    </article>
  )
}

export function Projects({ locale }: { locale: Locale }) {
  const text = getDictionary(locale).projects

  return (
    <section className='flex w-full flex-col gap-3 px-6 py-4 pt-24 lg:px-[20%]'>
      <PageTitle as='h2'>{text.title}</PageTitle>
      <ul className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
        {projects.map((project, index) => (
          <li key={project.title.pt} className='sm:first:col-span-2'>
            <ProjectCard project={project} isFeatured={index === 0} locale={locale} />
          </li>
        ))}
      </ul>
      <a
        href={social.github}
        target='_blank'
        rel='noreferrer'
        className='mt-6 flex w-fit items-center gap-2 text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white'
      >
        {text.viewMore}
        <Icon icon={MoveRight} />
      </a>
    </section>
  )
}
