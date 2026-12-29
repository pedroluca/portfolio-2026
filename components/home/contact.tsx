import { Mail } from 'lucide'
import { siGithub, siWhatsapp } from 'simple-icons'
import { BrandIcon } from '@/components/brand-icon'
import { primaryButtonClass, secondaryButtonClass } from '@/components/button-class'
import { Icon, Linkedin } from '@/components/icon'
import { PageTitle } from '@/components/page-title'
import { email, social } from '@/lib/site'
import { CopyEmailButton } from './copy-email-button'

// A mensagem já preenchida mostra que o contato veio do site
const whatsappUrl = `${social.whatsapp}?text=${encodeURIComponent('Olá, Pedro! Vi seu portfólio e queria falar com você.')}`

const profiles = [
  { label: 'LinkedIn', href: social.linkedin, icon: <Icon icon={Linkedin} size={20} /> },
  { label: 'GitHub', href: social.github, icon: <BrandIcon icon={siGithub} size={20} /> },
]

export function Contact() {
  return (
    <section id='contact-section' className='mb-16 flex w-full flex-col gap-3 px-6 py-4 pt-24 lg:px-[20%]'>
      <PageTitle as='h2'>Contato</PageTitle>
      <div className='flex flex-col items-start gap-6 rounded-2xl border border-zinc-200 bg-linear-to-br from-blue-500/20 to-blue-500/5 p-6 lg:p-10 dark:border-zinc-800'>
        <p className='max-w-xl text-2xl leading-snug font-semibold text-balance text-black lg:text-3xl dark:text-white'>
          Tem um projeto, uma ideia ou uma dúvida? Me manda uma mensagem.
        </p>

        <div className='flex flex-wrap gap-3'>
          <a href={whatsappUrl} target='_blank' rel='noopener noreferrer' className={primaryButtonClass}>
            <BrandIcon icon={siWhatsapp} size={18} />
            Chamar no WhatsApp
          </a>
          <a href={social.email} className={secondaryButtonClass}>
            <Icon icon={Mail} size={18} />
            Enviar e-mail
          </a>
        </div>

        <div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
          <p className='text-lg break-all text-zinc-700 dark:text-zinc-300'>{email}</p>
          <CopyEmailButton email={email} />
        </div>

        <ul className='flex flex-wrap gap-x-6 gap-y-2'>
          {profiles.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-2 py-2 font-medium text-zinc-700 transition-colors hover:text-black dark:text-zinc-300 dark:hover:text-white'
              >
                {icon}
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
