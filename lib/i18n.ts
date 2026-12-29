export const locales = ['pt', 'en'] as const

export type Locale = (typeof locales)[number]

export type Localized = Record<Locale, string>

// Texto simples vale para os dois idiomas: nomes próprios, marcas, usuários de redes
export type Translatable = string | Localized

// Usado no <html lang>, no hreflang e no JSON-LD
export const languageTags: Localized = { pt: 'pt-BR', en: 'en' }

export function localize(text: Translatable, locale: Locale) {
  return typeof text === 'string' ? text : text[locale]
}

// O português é o padrão e fica na raiz, nas mesmas URLs de sempre; o inglês fica em /en
export function localizePath(path: string, locale: Locale) {
  return locale === 'pt' ? path : `/en${path}`
}

// Caminho da página sem o idioma, sempre com a barra no final: /en/setup → /setup/
export function stripLocale(pathname: string) {
  const path = pathname.replace(/^\/en(?=\/|$)/, '')
  return path.endsWith('/') ? path : `${path}/`
}

// Endereços da mesma página em cada idioma, para o Google mostrar a versão certa a cada pessoa
export function languageAlternates(path: string, baseUrl = '') {
  return {
    [languageTags.pt]: baseUrl + localizePath(path, 'pt'),
    [languageTags.en]: baseUrl + localizePath(path, 'en'),
    'x-default': baseUrl + localizePath(path, 'pt'),
  }
}
