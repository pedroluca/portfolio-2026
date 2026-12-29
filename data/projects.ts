import type { StaticImageData } from 'next/image'
import financesLogo from '@/assets/images/projects/finances-app.webp'
import presenzoLogo from '@/assets/images/projects/presenzo-app.webp'
import tractusLogo from '@/assets/images/projects/tractus-app.webp'
import appFinances from '@/assets/images/projects/app-finances.webp'
import appTractus from '@/assets/images/projects/app-tractus.webp'
import sitePresenzo from '@/assets/images/projects/site-presenzo.webp'
import olimpiadas from '@/assets/images/projects/olimpiadas.webp'
import painelEstanciaA from '@/assets/images/projects/painel-estanciaa.webp'
import fazendaCedro from '@/assets/images/projects/fazenda-cedro.webp'
import crianca from '@/assets/images/projects/crianca.webp'
import ifbaiano from '@/assets/images/projects/ifbaiano.webp'
import type { Localized } from '@/lib/i18n'

export interface App {
  title: string
  description: Localized
  url: string
  technologies: string[]
  logo: StaticImageData
  // Print já com a moldura do celular e fundo transparente
  image: StaticImageData
  // Cor da marca, usada no fundo do bloco
  brandColor: string
}

export interface Project {
  title: Localized
  description: Localized
  // Sem url: sistema interno, sem página pública
  url?: string
  technologies: string[]
  image: StaticImageData
}

export const apps: App[] = [
  {
    title: 'Tractus',
    description: {
      pt: 'Monte seus treinos, registre cada série e acompanhe a evolução das cargas.',
      en: 'Build your workouts, log every set and track how your weights progress.',
    },
    url: 'https://site.apptractus.com.br/',
    technologies: ['React', 'React Native', 'TypeScript', 'Firebase'],
    logo: tractusLogo,
    image: appTractus,
    brandColor: '#27ae60',
  },
  {
    title: 'Finances',
    description: {
      pt: 'Organize faturas, compras parceladas e gastos compartilhados em um só lugar.',
      en: 'Organize credit card bills, installment purchases and shared expenses in one place.',
    },
    url: 'https://finances.pedroluca.dev.br/',
    technologies: ['React', 'React Native', 'TypeScript', 'PHP', 'MySQL'],
    logo: financesLogo,
    image: appFinances,
    brandColor: '#6d3bf5',
  },
  {
    title: 'Presenzo',
    description: {
      pt: 'Convites para eventos, com confirmação de presença online e lista de presentes.',
      en: 'Event invitations with online RSVP and a gift registry.',
    },
    url: 'https://presenzo.com.br/',
    technologies: ['React', 'TypeScript', 'PHP', 'MySQL'],
    logo: presenzoLogo,
    image: sitePresenzo,
    brandColor: '#cf8f6b',
  },
]

// O primeiro ganha o card largo, no topo da grade
export const projects: Project[] = [
  {
    title: { pt: 'Painel de Produção - Estância A', en: 'Production Dashboard - Estância A' },
    description: {
      pt: 'Sistema que organiza os pedidos e a produção de buquês e arranjos da Floricultura Estância A, do agendamento à entrega.',
      en: 'System that organizes the orders and production of bouquets and arrangements at the Estância A flower shop, from scheduling to delivery.',
    },
    technologies: ['React', 'TypeScript', 'PHP', 'MySQL'],
    image: painelEstanciaA,
  },
  {
    title: {
      pt: 'I Olimpíadas Científicas do Território Sertão Produtivo',
      en: '1st Science Olympiad of the Sertão Produtivo Territory',
    },
    description: {
      pt: 'Site do evento, com datas, inscrições e contato para os participantes.',
      en: 'Event website with dates, registration and contact details for participants.',
    },
    url: 'https://olimpiadas-cientificas.vercel.app/',
    technologies: ['React', 'Laravel'],
    image: olimpiadas,
  },
  {
    title: { pt: 'Site Fazenda Cedro', en: 'Fazenda Cedro Website' },
    description: {
      pt: 'Site institucional que apresenta a fazenda a visitantes e interessados.',
      en: 'Institutional website that presents the farm to visitors and anyone interested.',
    },
    url: 'https://fazendacedro.vercel.app/',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    image: fazendaCedro,
  },
  {
    title: { pt: 'Blog Criança Alerta', en: 'Criança Alerta Blog' },
    description: {
      pt: 'Blog que ensina crianças e adolescentes sobre seus direitos, com cards interativos e um jogo em Scratch.',
      en: 'Blog that teaches children and teenagers about their rights, with interactive cards and a Scratch game.',
    },
    url: 'https://tan-ant-672552.hostingersite.com/',
    technologies: ['PHP', 'JavaScript', 'Materialize'],
    image: crianca,
  },
  {
    title: { pt: 'Site do IF Baiano - Guanambi', en: 'IF Baiano Website - Guanambi' },
    description: {
      pt: 'Releitura do site do campus, feita como atividade acadêmica.',
      en: 'A redesign of the campus website, made as an academic assignment.',
    },
    url: 'https://repage-if-baiano.vercel.app/',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: ifbaiano,
  },
]
