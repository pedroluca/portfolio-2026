'use client'

import { usePathname } from 'next/navigation'
import { languageTags, locales, localizePath, stripLocale, type Locale } from '@/lib/i18n'
import { pagePaths } from '@/lib/site'

export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const path = stripLocale(usePathname())
  const target = locale === 'pt' ? 'en' : 'pt'
  // Na página 404 o endereço não existe em nenhum idioma, então a troca leva à home
  const targetPath = pagePaths.find((page) => page === path) ?? '/'

  // <a> comum em vez de <Link>: cada idioma tem seu root layout, e a troca sempre recarrega a página
  return (
    <a
      href={localizePath(targetPath, target)}
      hrefLang={languageTags[target]}
      lang={languageTags[target]}
      aria-label={label}
      title={label}
      className='flex items-center gap-0.5 rounded-md border border-transparent p-1.5 text-sm font-semibold hover:border-black/60 dark:hover:border-white/60'
    >
      {locales.map((option) => (
        <span
          key={option}
          className={`rounded-sm px-1.5 py-0.5 uppercase ${option === locale ? 'bg-black/10 text-black dark:bg-white/15 dark:text-white' : 'text-zinc-600 dark:text-zinc-400'}`}
        >
          {option}
        </span>
      ))}
    </a>
  )
}
