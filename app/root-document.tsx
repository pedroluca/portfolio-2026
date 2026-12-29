import { Analytics } from '@vercel/analytics/next'
import type { ReactNode } from 'react'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header/header'
import { ThemeScript } from '@/components/theme-script'
import { languageTags, type Locale } from '@/lib/i18n'
import './globals.css'

// Documento comum aos root layouts. É um por idioma, porque o `lang` do <html> muda entre eles
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    // `dark` é o tema padrão e já sai no HTML; o script abaixo só troca se o visitante escolheu o claro.
    // suppressHydrationWarning porque essa classe pode diferir do JSX antes da hidratação.
    // data-scroll-behavior: o Next desliga o scroll suave ao trocar de rota, mantendo nas âncoras
    <html lang={languageTags[locale]} className='dark' data-scroll-behavior='smooth' suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      {/* Extensões como ColorZilla e Grammarly injetam atributos no <body> antes da hidratação */}
      <body className='flex min-h-screen w-full flex-col' suppressHydrationWarning>
        <Header locale={locale} />
        <main className='flex w-full flex-1 flex-col'>{children}</main>
        <Footer />
        {/* O Vercel Web Analytics só existe em deploys na Vercel; em outro host o script dá 404 */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
