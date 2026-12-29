import type { MetadataRoute } from 'next'
import { languageAlternates, locales, localizePath } from '@/lib/i18n'
import { pagePaths, site } from '@/lib/site'

export const dynamic = 'force-static'

type PageSettings = Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority'>

const settings: Record<(typeof pagePaths)[number], PageSettings> = {
  '/': { changeFrequency: 'monthly', priority: 1 },
  '/setup/': { changeFrequency: 'monthly', priority: 0.8 },
  '/links/': { changeFrequency: 'yearly', priority: 0.5 },
}

// Gerado no build, com cada página nos dois idiomas. As rotas vêm de `pagePaths`, em lib/site.ts
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return pagePaths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}${localizePath(path, locale)}`,
      lastModified,
      ...settings[path],
      alternates: { languages: languageAlternates(path, site.url) },
    })),
  )
}
