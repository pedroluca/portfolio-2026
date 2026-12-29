import type { Locale } from '@/lib/i18n'
import { en } from './en'
import { pt, type Dictionary } from './pt'

export type { Dictionary }

const dictionaries: Record<Locale, Dictionary> = { pt, en }

// Só em Server Components: os Client Components recebem os textos por props, sem levar os dois idiomas pro navegador
export function getDictionary(locale: Locale) {
  return dictionaries[locale]
}
