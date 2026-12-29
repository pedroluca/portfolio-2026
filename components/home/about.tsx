import Image from 'next/image'
import profile from '@/assets/images/profile.webp'
import { PageTitle } from '@/components/page-title'
import { getDictionary } from '@/dictionaries'
import type { Locale } from '@/lib/i18n'
import { getAge, site } from '@/lib/site'
import { Age } from './age'
import { CareerTimeline } from './career-timeline'
import { TechnologyList } from './technology-list'

const technologies = ['React', 'Next.js', 'React Native', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PHP', 'Firebase', 'SQL']

export function About({ locale }: { locale: Locale }) {
  const { about } = getDictionary(locale)

  return (
    <section id='about-section' className='flex w-full flex-col gap-3 px-6 pt-24 pb-16 sm:pb-4 lg:px-[20%]'>
      <PageTitle as='h2'>{about.title}</PageTitle>
      <div className='flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-10'>
        <Image
          src={profile}
          alt={about.photoAlt}
          sizes='(min-width: 1280px) 256px, (min-width: 1024px) 192px, 160px'
          placeholder='blur'
          className='size-40 shrink-0 lg:size-48 xl:size-64'
        />

        <div className='flex flex-col gap-5 leading-relaxed lg:text-lg'>
          <p>
            {about.beforeAge}
            <Age atBuild={getAge(site.birthDate)} />
            {about.afterAge}
          </p>
          <p>{about.work}</p>
          <TechnologyList technologies={technologies} locale={locale} />
        </div>
      </div>
      <CareerTimeline locale={locale} />
    </section>
  )
}
