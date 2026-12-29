import type { StaticImageData } from 'next/image'
import laptop from '@/assets/images/setup/laptop.webp'
import monitor from '@/assets/images/setup/monitor.webp'
import monitor2 from '@/assets/images/setup/monitor2.webp'
import earpods from '@/assets/images/setup/earpods.webp'
import headphone from '@/assets/images/setup/headphone.webp'
import mouse from '@/assets/images/setup/mouse.webp'
import mousepad from '@/assets/images/setup/mousepad.webp'
import smartphone2 from '@/assets/images/setup/smartphone2.webp'
import smartwatch from '@/assets/images/setup/smartwatch.webp'
import alexa from '@/assets/images/setup/alexa.webp'
import hub from '@/assets/images/setup/hub-usbc.webp'
import moleskine from '@/assets/images/setup/moleskine.webp'
import vscode from '@/assets/images/setup/vscode.webp'
import vesper from '@/assets/images/setup/vesper.webp'
import jetbrains from '@/assets/images/setup/jetbrains.webp'
import hyper from '@/assets/images/setup/hyper.webp'
import gitBash from '@/assets/images/setup/git-bash.webp'
import brave from '@/assets/images/setup/brave.webp'
import ardia from '@/assets/images/setup/ardia.webp'
import chrome from '@/assets/images/setup/chrome.webp'
import notion from '@/assets/images/setup/notion.webp'
import spotify from '@/assets/images/setup/spotify.webp'
import github from '@/assets/images/setup/github.webp'
import codigoLimpo from '@/assets/images/setup/codigo.webp'
import arquitetura from '@/assets/images/setup/arquitetura.webp'
import essencialismo from '@/assets/images/setup/essencialismo.webp'
import pinho from '@/assets/images/setup/pinho.webp'
import deschamps from '@/assets/images/setup/deschamps.webp'
import codecon from '@/assets/images/setup/codecon.webp'
import designDev from '@/assets/images/setup/design-dev-logo.webp'
import birobirobiro from '@/assets/images/setup/birobirobiro.webp'
import theNews from '@/assets/images/setup/the_news.webp'

export interface SetupItem {
  name: string
  // Tipo do item, autor do livro ou assunto da newsletter
  category: string
  // Por que uso, em uma frase curta
  note?: string
  // Sem `url` o card fica só como informação, para quando a loja sai do ar
  url?: string
  image: StaticImageData
  roundImage?: boolean
  // Logos pretos somem no tema escuro e logos brancos no claro
  invertOn?: 'light' | 'dark'
}

export interface SetupSection {
  id: string
  title: string
  // Linha com ícone pequeno no lugar do card com foto grande
  compact?: boolean
  items: SetupItem[]
}

// Itens comentados continuam com a imagem em assets/images/setup: basta importar e descomentar
export const setupSections: SetupSection[] = [
  {
    id: 'workstation-section',
    title: 'Equipamentos',
    items: [
      { image: laptop, name: 'Samsung Galaxy Book3 360 13.3"', category: 'Laptop', note: 'Leve, fino e portátil, mas potente, de uma marca em que confio.', url: 'https://www.amazon.com.br/dp/B0C5RY1WG9' },
      { image: monitor, name: 'LG Ultrawide 25UM58G-P 25"', category: 'Monitor', note: 'Fica no escritório.', url: 'https://www.lg.com/br/monitores/monitores-ultrawide/25um58g-p/' },
      { image: monitor2, name: 'Samsung S3 24"', category: 'Monitor', note: 'Fica em casa.', url: 'https://www.mercadolivre.com.br/monitor-gamer-samsung-24-fhd100-hz-hdmi-vgapreto-s3/p/MLB46560669' },
      // { image: monitor2, name: 'Samsung S3 24"', category: 'Monitor', url: 'https://www.artsolutioninformatica.com.br/monitor-lg-flatron-e1941c-185-polegadas' },
      { image: earpods, name: 'QCY HT08 Pro', category: 'Earpods', url: 'https://www.amazon.com.br/dp/B0D4QRHDZ9' },
      { image: headphone, name: 'QCY H3', category: 'Headphone', url: 'https://www.amazon.com.br/dp/B0CFFD7K4F' },
      // { image: headset, name: 'Razer Kraken Lite', category: 'Headset', url: 'https://www.amazon.com.br/gp/product/B07XC936P8/ref=ppx_yo_dt_b_asin_title_o01_s00?ie=UTF8&psc=1' },
      { image: mouse, name: 'App-Tech MWR560', category: 'Mouse', note: 'Mais confortável, e ainda é recarregável.', url: 'https://www.kalunga.com.br/prod/mouse-sem-fio-ergonomico-recarregavel-1600dpi-preto-mwr560-app-tech-cx-1-un/436344' },
      { image: mousepad, name: 'Eddias Deskpad Office', category: 'Mousepad' },
      { image: smartphone2, name: 'Samsung Galaxy S25 5G', category: 'Smartphone', url: 'https://www.mercadolivre.com.br/samsung-galaxy-s25-5g-256gb-12gb-camera-tripla-azul-marinho/p/MLB45502223' },
      // { image: smartphone, name: 'Redmi Note 11 Pro', category: 'Smartphone', url: 'https://www.mi.com/br/product/redmi-note-11-pro/' },
      { image: smartwatch, name: 'Samsung Galaxy Fit3', category: 'Smartband', url: 'https://www.mercadolivre.com.br/samsung-smartwatch-galaxy-fit3-grafite/p/MLB34163245' },
      { image: alexa, name: 'Alexa Echo Dot 4ª gen', category: 'Assistente', url: 'https://www.amazon.com.br/dp/B084J4WP6J' },
      { image: hub, name: 'Hub USB-C -> USB-A', category: 'Acessório', url: 'https://pt.aliexpress.com/item/1005005445851704.html' },
      { image: moleskine, name: 'Moleskine', category: 'Acessório', url: 'https://www.desenherabisque.com.br/' },
    ],
  },
  {
    id: 'coding-section',
    title: 'Desenvolvimento',
    compact: true,
    items: [
      // { image: antigravity, name: 'Antigravity', category: 'IDE', url: 'https://antigravity.google/' },
      { image: vscode, name: 'VS Code', category: 'IDE', url: 'https://code.visualstudio.com/' },
      { image: vesper, name: 'Vesper++', category: 'Tema', note: 'Minimalista, escuro e bonito.', url: 'https://marketplace.visualstudio.com/items?itemName=Obstinate.vesper-pp', roundImage: true },
      // { image: vesper, name: 'Vesper Extended Cursor', category: 'Tema', url: 'https://open-vsx.org/extension/oreofreakshake/vesper-extended-cursor', roundImage: true },
      { image: jetbrains, name: 'JetBrains Mono', category: 'Fonte', url: 'https://www.jetbrains.com/pt-br/lp/mono/', invertOn: 'light' },
      { image: hyper, name: 'Hyper', category: 'Terminal', url: 'https://hyper.is/' },
      { image: gitBash, name: 'Git Bash for Windows', category: 'Shell', url: 'https://git-scm.com/' },
    ],
  },
  {
    id: 'web-tools-section',
    title: 'Programas',
    compact: true,
    items: [
      { image: brave, name: 'Brave Browser', category: 'Navegador', note: 'Para o uso do dia a dia.', url: 'https://brave.com', roundImage: true },
      { image: ardia, name: 'Ardia', category: 'Navegador', note: 'Entrou no lugar do Arc, que foi descontinuado.', url: 'https://ardia.dev' },
      // { image: arc, name: 'Arc Browser for Windows', category: 'Navegador', url: 'https://arc.net', roundImage: true },
      { image: chrome, name: 'Google Chrome', category: 'Navegador', note: 'Para a PROCEDE e para desenvolver.', url: 'https://www.google.com/intl/pt-BR/chrome' },
      { image: notion, name: 'Notion', category: 'Anotações', url: 'https://notion.com', invertOn: 'dark' },
      { image: spotify, name: 'Spotify', category: 'Música', url: 'https://spotify.com' },
      // { image: googleDrive, name: 'Google Drive', category: 'Cloud', url: 'https://drive.google.com' },
      { image: github, name: 'GitHub', category: 'Controle de Versão', url: 'https://github.com', invertOn: 'dark' },
    ],
  },
  {
    id: 'books-section',
    title: 'Livros',
    compact: true,
    items: [
      { image: codigoLimpo, name: 'Código Limpo', category: 'Robert C. Martin', note: 'Aprendi a reaproveitar código e a deixá-lo seguro e claro sem comentários.', url: 'https://www.amazon.com.br/dp/8576082675' },
      { image: arquitetura, name: 'Arquitetura Limpa', category: 'Robert C. Martin', url: 'https://www.amazon.com.br/dp/8550804606' },
      { image: essencialismo, name: 'Essencialismo', category: 'Greg McKeown', url: 'https://www.amazon.com.br/dp/8543102146' },
      // { image: estruturaDados, name: 'Estrutura de Dados', category: 'Livro', url: '/setup' },
      // { image: devAndroid, name: 'Aplicativos para o Android', category: 'Livro', url: '/setup' },
      // { image: lotrBox, name: 'O Senhor dos Anéis', category: 'Box de livros', url: 'https://www.amazon.com.br/dp/8595086354?ref=ppx_yo2ov_dt_b_fed_asin_title' },
      // { image: solasterion, name: 'Solasterion', category: 'Livro', url: 'https://solasterion.com' },
    ],
  },
  {
    id: 'newsletter-section',
    title: 'Newsletters',
    compact: true,
    items: [
      { image: pinho, name: 'Pinho', category: 'Mentalidade', url: 'https://pinhoco.substack.com/about', roundImage: true },
      { image: deschamps, name: 'Filipe Deschamps', category: 'Notícias de tecnologia', url: 'https://filipedeschamps.com.br/newsletter', roundImage: true },
      { image: codecon, name: 'Codecon', category: 'Notícias do mundo dev', url: 'https://codecon.substack.com' },
      { image: designDev, name: 'Design Dev', category: 'Design e front-end', url: 'https://design.dev/', invertOn: 'light' },
      { image: birobirobiro, name: 'Birobirobiro', category: 'Programação', url: 'https://birobirobiro.substack.com', roundImage: true },
      { image: theNews, name: 'The News', category: 'Notícias gerais', url: 'https://thenewscc.beehiiv.com/subscribe?ref=huLORfHEBz' },
    ],
  },
]
