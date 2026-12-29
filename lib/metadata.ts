import type { Metadata } from 'next'
import { languageAlternates, localizePath, type Locale, type Localized } from './i18n'
import { site } from './site'

// Formato que o Open Graph espera, com sublinhado
const openGraphLocales: Localized = { pt: 'pt_BR', en: 'en_US' }

export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: {
      default: site.title[locale],
      template: `%s | ${site.name}`,
    },
    description: site.description[locale],
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    openGraph: {
      type: 'website',
      locale: openGraphLocales[locale],
      siteName: site.name,
    },
    twitter: {
      card: 'summary_large_image',
    },
  }
}

interface PageMetadataOptions {
  locale: Locale
  // Sem título, a página usa o título padrão do layout (caso da home)
  title?: string
  description: string
  // Caminho em português; o do idioma sai de `locale`
  path: string
}

// O `openGraph` de uma página substitui o do layout inteiro, então cada página monta o seu completo.
// A imagem vem do opengraph-image.tsx de cada rota, e o Next copia título, descrição e imagem pro Twitter
export function pageMetadata({ locale, title, description, path }: PageMetadataOptions): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : site.title[locale]
  const url = localizePath(path, locale)

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      locale: openGraphLocales[locale],
      siteName: site.name,
      url,
      title: fullTitle,
      description,
    },
  }
}
