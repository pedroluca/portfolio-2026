import { getDictionary } from '@/dictionaries'
import type { Locale } from '@/lib/i18n'

export function TechnologyList({ technologies, locale }: { technologies: string[]; locale: Locale }) {
  return (
    <ul aria-label={getDictionary(locale).technologies} className='flex flex-wrap gap-2'>
      {technologies.map((technology) => (
        <li
          key={technology}
          className='rounded-full bg-black/5 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-white/10 dark:text-zinc-300'
        >
          {technology}
        </li>
      ))}
    </ul>
  )
}
