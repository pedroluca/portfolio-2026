import Image from 'next/image'
import { BrandIcon } from '@/components/brand-icon'
import { Icon } from '@/components/icon'
import type { LinkIcon, SocialLink } from '@/data/links'
import { localize, type Locale } from '@/lib/i18n'

function SocialIcon({ icon }: { icon: LinkIcon }) {
  const className = 'size-10 shrink-0'

  switch (icon.type) {
    case 'brand':
      return <BrandIcon icon={icon.icon} color={icon.adaptive ? 'currentColor' : 'brand'} className={className} />
    case 'lucide':
      return <Icon icon={icon.icon} color={icon.color} className={className} />
    case 'image':
      return <Image src={icon.image} alt='' width={40} placeholder='blur' className={`${className} rounded-xl object-cover`} />
  }
}

export function LinkCard({ label, description, url, icon, locale }: SocialLink & { locale: Locale }) {
  const href = localize(url, locale)
  const isWebLink = href.startsWith('http')

  return (
    <a
      href={href}
      {...(isWebLink && { target: '_blank', rel: 'noopener noreferrer' })}
      className='flex h-full items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 text-black transition-colors hover:border-blue-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:hover:border-blue-500'
    >
      <SocialIcon icon={icon} />
      <div className='min-w-0'>
        <h3 className='text-lg leading-snug font-semibold'>{localize(label, locale)}</h3>
        <p className='text-sm wrap-anywhere text-zinc-600 dark:text-zinc-400'>{localize(description, locale)}</p>
      </div>
    </a>
  )
}
