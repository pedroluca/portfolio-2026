import Image from 'next/image'
import type { SetupItem } from '@/data/setup'
import { localize, type Locale } from '@/lib/i18n'

const invertClassName = {
  light: 'invert dark:invert-0',
  dark: 'dark:invert',
}

interface SetupCardProps extends SetupItem {
  compact?: boolean
  locale: Locale
}

export function SetupCard({ name, category, url, image, roundImage, invertOn, compact, locale }: SetupCardProps) {
  const imageClassName = `object-contain ${invertOn ? invertClassName[invertOn] : ''}`
  const className = `flex h-full rounded-2xl border border-zinc-200 bg-white text-black dark:border-zinc-800 dark:bg-zinc-900 dark:text-white ${compact ? 'items-center gap-4 p-3' : 'flex-col p-4'}`

  const content = compact ? (
    <>
      <Image
        src={image}
        alt=''
        width={48}
        height={48}
        placeholder='blur'
        className={`size-12 shrink-0 ${imageClassName} ${roundImage ? 'rounded-lg' : ''}`}
      />
      <div className='min-w-0'>
        <h3 className='leading-snug font-semibold'>{localize(name, locale)}</h3>
        <p className='text-sm text-zinc-600 dark:text-zinc-400'>{localize(category, locale)}</p>
      </div>
    </>
  ) : (
    <>
      <Image
        src={image}
        alt=''
        height={144}
        placeholder='blur'
        className={`mb-3 h-24 w-auto self-center md:h-36 ${imageClassName} ${roundImage ? 'rounded-xl' : ''}`}
      />
      <h3 className='leading-snug font-semibold lg:text-lg'>{localize(name, locale)}</h3>
      <p className='text-sm text-zinc-600 dark:text-zinc-400'>{localize(category, locale)}</p>
    </>
  )

  if (!url) return <div className={className}>{content}</div>

  return (
    <a
      href={localize(url, locale)}
      target='_blank'
      rel='noopener noreferrer'
      className={`${className} transition-colors hover:border-blue-500 dark:hover:border-blue-500`}
    >
      {content}
    </a>
  )
}
