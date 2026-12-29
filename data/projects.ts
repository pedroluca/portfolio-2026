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

export interface App {
  title: string
  description: string
  url: string
  technologies: string[]
  logo: StaticImageData
  // Print já com a moldura do celular e fundo transparente
  image: StaticImageData
  // Cor da marca, usada no fundo do bloco
  brandColor: string
}

export interface Project {
  title: string
  description: string
  // Sem url: sistema interno, sem página pública
  url?: string
  technologies: string[]
  image: StaticImageData
}

export const apps: App[] = [
  {
    title: 'Tractus',
    description: 'Monte seus treinos, registre cada série e acompanhe a evolução das cargas.',
    url: 'https://site.apptractus.com.br/',
    technologies: ['React', 'React Native', 'TypeScript', 'Firebase'],
    logo: tractusLogo,
    image: appTractus,
    brandColor: '#27ae60',
  },
  {
    title: 'Finances',
    description: 'Organize faturas, compras parceladas e gastos compartilhados em um só lugar.',
    url: 'https://finances.pedroluca.dev.br/',
    technologies: ['React', 'React Native', 'TypeScript', 'PHP', 'MySQL'],
    logo: financesLogo,
    image: appFinances,
    brandColor: '#6d3bf5',
  },
  {
    title: 'Presenzo',
    description: 'Convites para eventos, com confirmação de presença online e lista de presentes.',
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
    title: 'Painel de Produção - Estância A',
    description:
      'Sistema que organiza os pedidos e a produção de buquês e arranjos da Floricultura Estância A, do agendamento à entrega.',
    technologies: ['React', 'TypeScript', 'PHP', 'MySQL'],
    image: painelEstanciaA,
  },
  {
    title: 'I Olimpíadas Científicas do Território Sertão Produtivo',
    description: 'Site do evento, com datas, inscrições e contato para os participantes.',
    url: 'https://olimpiadas-cientificas.vercel.app/',
    technologies: ['React', 'Laravel'],
    image: olimpiadas,
  },
  {
    title: 'Site Fazenda Cedro',
    description: 'Site institucional que apresenta a fazenda a visitantes e interessados.',
    url: 'https://fazendacedro.vercel.app/',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    image: fazendaCedro,
  },
  {
    title: 'Blog Criança Alerta',
    description:
      'Blog que ensina crianças e adolescentes sobre seus direitos, com cards interativos e um jogo em Scratch.',
    url: 'https://tan-ant-672552.hostingersite.com/',
    technologies: ['PHP', 'JavaScript', 'Materialize'],
    image: crianca,
  },
  {
    title: 'Site do IF Baiano - Guanambi',
    description: 'Releitura do site do campus, feita como atividade acadêmica.',
    url: 'https://repage-if-baiano.vercel.app/',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: ifbaiano,
  },
]
