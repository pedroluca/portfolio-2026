import profile from '@/assets/images/profile.webp'
import { getDictionary } from '@/dictionaries'
import { languageTags, localizePath, type Locale } from './i18n'
import { site, social } from './site'

const personId = `${site.url}/#person`
const websiteId = `${site.url}/#website`

const personSchema = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  url: site.url,
  image: `${site.url}${profile.src}`,
  worksFor: { '@type': 'Organization', name: 'PROCEDE' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Instituto Federal Baiano - Campus Guanambi' },
  knowsAbout: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Python', 'Django', 'PHP', 'Laravel', 'SQL', 'Java', 'C'],
  sameAs: [social.github, social.linkedin, social.instagram, social.threads, social.youtube],
}

const websiteSchema = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: site.url,
  name: site.name,
  inLanguage: Object.values(languageTags),
  author: { '@id': personId },
}

// A home é a página de perfil: o Google usa ProfilePage + Person para entender quem é o autor do site
export function homeJsonLd(locale: Locale) {
  const url = `${site.url}${localizePath('/', locale)}`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: site.title[locale],
        inLanguage: languageTags[locale],
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      { ...personSchema, jobTitle: site.jobTitle[locale] },
      websiteSchema,
    ],
  }
}

export function breadcrumbJsonLd(name: string, path: string, locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: getDictionary(locale).breadcrumbHome, item: `${site.url}${localizePath('/', locale)}` },
      { '@type': 'ListItem', position: 2, name, item: `${site.url}${localizePath(path, locale)}` },
    ],
  }
}
