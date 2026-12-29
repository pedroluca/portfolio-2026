import Image from 'next/image'
import Link from 'next/link'
import logo from '@/assets/images/logo.svg'
import { getDictionary } from '@/dictionaries'
import { localizePath, type Locale } from '@/lib/i18n'
import { LanguageSwitch } from './language-switch'
import { SiteNav } from './site-nav'
import { ThemeToggle } from './theme-toggle'

export function Header({ locale }: { locale: Locale }) {
  const { header, nav } = getDictionary(locale)

  // Com a barra no final, como no endereço: é por essa comparação que o menu destaca a página atual
  const navItems = [
    { label: nav.projects, href: localizePath('/#projects-section', locale) },
    { label: nav.about, href: localizePath('/#about-section', locale) },
    { label: nav.contact, href: localizePath('/#contact-section', locale) },
    { label: nav.setup, href: localizePath('/setup/', locale) },
    { label: nav.links, href: localizePath('/links/', locale) },
  ]

  return (
    <header className='fixed z-30 flex h-16 w-full items-center justify-between border-b border-black/10 px-3 py-1 backdrop-blur-md lg:px-[20%] dark:border-white/20'>
      <div className='flex items-center gap-4'>
        <Link href={localizePath('/', locale)} className='flex items-center'>
          <Image src={logo} alt={header.logoAlt} loading='eager' className='size-10 invert dark:invert-0' />
        </Link>
        <div className='flex items-center gap-1'>
          <ThemeToggle label={header.toggleTheme} />
          <LanguageSwitch locale={locale} label={header.switchLanguage} />
        </div>
      </div>
      <SiteNav items={navItems} labels={{ nav: nav.label, open: nav.openMenu, close: nav.closeMenu }} />
    </header>
  )
}
