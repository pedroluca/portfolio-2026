import type { Localized } from './i18n'

function whatsappUrl(message: string) {
  return `https://wa.me/5577936181281?text=${encodeURIComponent(message)}`
}

export const site = {
  name: 'Pedro Luca Prates',
  url: 'https://pedroluca.dev.br',
  title: {
    pt: 'Pedro Luca Prates | Desenvolvedor Fullstack',
    en: 'Pedro Luca Prates | Fullstack Developer',
  } satisfies Localized,
  jobTitle: { pt: 'Desenvolvedor Fullstack', en: 'Fullstack Developer' } satisfies Localized,
  description: {
    pt: 'Pedro Luca Prates é desenvolvedor fullstack especializado em aplicações web modernas, React, Node.js e sistemas escaláveis.',
    en: 'Pedro Luca Prates is a fullstack developer specialized in modern web applications, React, Node.js and scalable systems.',
  } satisfies Localized,
  // Mês 0-indexado, como no Date
  birthDate: { year: 2003, month: 0, day: 28 },
}

// Páginas que existem nos dois idiomas. Rota nova precisa entrar aqui: o sitemap e a troca de idioma usam esta lista
export const pagePaths = ['/', '/setup/', '/links/'] as const

export const email = 'pedrolucadev@outlook.com'

export const social = {
  linkedin: 'https://linkedin.com/in/pedrolucaofc',
  github: 'https://github.com/pedroluca',
  instagram: 'https://instagram.com/pedroluca.p',
  threads: 'https://www.threads.net/@pedroluca.p',
  youtube: 'https://youtube.com/@pedroluca.p',
  duolingo: 'https://www.duolingo.com/profile/pedroluca.p',
  email: `mailto:${email}`,
  // A mensagem já preenchida mostra que o contato veio do site
  whatsapp: {
    pt: whatsappUrl('Olá, Pedro! Vi seu portfólio e queria falar com você.'),
    en: whatsappUrl("Hi, Pedro! I saw your portfolio and I'd like to talk to you."),
  } satisfies Localized,
}

export function getAge({ year, month, day }: typeof site.birthDate, today = new Date()) {
  const age = today.getFullYear() - year
  const hadBirthdayThisYear =
    today.getMonth() > month || (today.getMonth() === month && today.getDate() >= day)
  return hadBirthdayThisYear ? age : age - 1
}
