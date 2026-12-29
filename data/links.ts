import { Mail, type IconNode } from 'lucide'
import type { StaticImageData } from 'next/image'
import {
  siDuolingo,
  siGithub,
  siInstagram,
  siThreads,
  siWhatsapp,
  siYoutube,
  type SimpleIcon,
} from 'simple-icons'
import financesLogo from '@/assets/images/projects/finances-app.webp'
import presenzoLogo from '@/assets/images/projects/presenzo-app.webp'
import tractusLogo from '@/assets/images/projects/tractus-app.webp'
import { Linkedin } from '@/components/icon'
import { email, social } from '@/lib/site'

export type LinkIcon =
  // `adaptive` usa a cor do texto: as marcas do GitHub e do Threads são quase pretas e sumiriam no tema escuro
  | { type: 'brand'; icon: SimpleIcon; adaptive?: boolean }
  | { type: 'lucide'; icon: IconNode; color: string }
  | { type: 'image'; image: StaticImageData }

export interface SocialLink {
  label: string
  // Usuário, endereço ou o que a pessoa encontra ao abrir
  description: string
  url: string
  icon: LinkIcon
}

export interface LinkSection {
  title: string
  links: SocialLink[]
}

export const linkSections: LinkSection[] = [
  {
    title: 'Fale comigo',
    links: [
      { label: 'WhatsApp', description: 'Mande uma mensagem', url: social.whatsapp, icon: { type: 'brand', icon: siWhatsapp } },
      { label: 'E-mail', description: email, url: social.email, icon: { type: 'lucide', icon: Mail, color: '#5e95eb' } },
      { label: 'LinkedIn', description: 'Pedro Luca Prates', url: social.linkedin, icon: { type: 'lucide', icon: Linkedin, color: '#0a66c2' } },
      { label: 'GitHub', description: '@pedroluca', url: social.github, icon: { type: 'brand', icon: siGithub, adaptive: true } },
    ],
  },
  {
    title: 'Meus aplicativos',
    links: [
      { label: 'Tractus', description: 'Treinos', url: 'https://site.apptractus.com.br/', icon: { type: 'image', image: tractusLogo } },
      { label: 'Finances', description: 'Faturas e gastos', url: 'https://finances.pedroluca.dev.br/', icon: { type: 'image', image: financesLogo } },
      { label: 'Presenzo', description: 'Convites online', url: 'https://presenzo.com.br/', icon: { type: 'image', image: presenzoLogo } },
    ],
  },
  {
    title: 'Redes',
    links: [
      { label: 'Instagram', description: '@pedroluca.p', url: social.instagram, icon: { type: 'brand', icon: siInstagram } },
      { label: 'Threads', description: '@pedroluca.p', url: social.threads, icon: { type: 'brand', icon: siThreads, adaptive: true } },
      { label: 'YouTube', description: '@pedroluca.p', url: social.youtube, icon: { type: 'brand', icon: siYoutube } },
      { label: 'Duolingo', description: 'pedroluca.p', url: social.duolingo, icon: { type: 'brand', icon: siDuolingo } },
      // { label: 'X (Twitter)', description: '@pedrolucaofc', url: 'https://twitter.com/pedrolucaofc', icon: { type: 'brand', icon: siX } },
      // { label: 'Twitch', description: 'PedroLucaOFC', url: 'https://twitch.tv/PedroLucaOFC', icon: { type: 'brand', icon: siTwitch } },
    ],
  },
]
