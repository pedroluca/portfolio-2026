import { ChevronDown } from 'lucide'
import { primaryButtonClass, secondaryButtonClass } from '@/components/button-class'
import { Icon } from '@/components/icon'
import { site } from '@/lib/site'

export function Hero() {
  return (
    <section className='relative flex min-h-svh w-full flex-col justify-center border-b border-zinc-200 px-6 py-24 lg:px-[20%] dark:border-zinc-800'>
      <p className='text-lg font-medium text-blue-600 dark:text-blue-400'>{site.jobTitle}</p>
      <h1 className='mt-2 text-5xl font-bold tracking-tight text-balance text-black lg:text-7xl dark:text-white'>
        {site.name}
      </h1>
      <p className='mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-zinc-600 lg:text-xl dark:text-zinc-400'>
        Desenvolvo sistemas web e aplicativos, do banco de dados à interface. Hoje crio portais para a gestão pública na
        PROCEDE e meus próprios produtos: Tractus, Finances e Presenzo.
      </p>

      {/* Âncoras comuns: a rolagem suave vem do scroll-behavior do CSS, sem JS */}
      <div className='mt-10 flex flex-wrap gap-3'>
        <a href='#projects-section' className={primaryButtonClass}>
          Ver projetos
        </a>
        <a href='#contact-section' className={secondaryButtonClass}>
          Falar comigo
        </a>
      </div>

      {/* Só um aviso visual de que a página continua; o destino é o mesmo de "Ver projetos" */}
      <Icon
        icon={ChevronDown}
        className='absolute bottom-6 left-1/2 size-8 -translate-x-1/2 text-zinc-400 motion-safe:animate-bounce dark:text-zinc-600'
      />
    </section>
  )
}
