import Image from 'next/image'
import profile from '@/assets/images/profile.webp'
import { PageTitle } from '@/components/page-title'
import { getAge, site } from '@/lib/site'
import { Age } from './age'
import { CareerTimeline } from './career-timeline'
import { TechnologyList } from './technology-list'

const technologies = ['React', 'Next.js', 'React Native', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PHP', 'Firebase', 'SQL']

export function About() {
  return (
    <section id='about-section' className='flex w-full flex-col gap-3 px-6 pt-24 pb-16 sm:pb-4 lg:px-[20%]'>
      <PageTitle as='h2'>Sobre mim</PageTitle>
      <div className='flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-10'>
        <Image
          src={profile}
          alt='Foto de Pedro Luca Prates'
          sizes='(min-width: 1280px) 256px, (min-width: 1024px) 192px, 160px'
          placeholder='blur'
          className='size-40 shrink-0 lg:size-48 xl:size-64'
        />

        <div className='flex flex-col gap-5 leading-relaxed lg:text-lg'>
          <p>
            Tenho <Age atBuild={getAge(site.birthDate)} /> anos e programo desde 2018. Sou formado em Análise e
            Desenvolvimento de Sistemas e técnico em Informática para Internet pelo IF Baiano, em Guanambi.
          </p>
          <p>
            Na PROCEDE, participei do planejamento e fui o responsável pelo desenvolvimento do novo portal municipal da
            empresa, que reúne transparência, Diário Oficial, licitações, ouvidoria e serviços públicos. Também atuo no
            GECOF, o sistema que administra e publica as informações desses portais.
          </p>
          <TechnologyList technologies={technologies} />
        </div>
      </div>
      <CareerTimeline />
    </section>
  )
}
