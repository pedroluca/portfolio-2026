import { LinksPage } from '@/components/links-page'
import { getDictionary } from '@/dictionaries'
import { pageMetadata } from '@/lib/metadata'

const { title, description } = getDictionary('pt').links

export const metadata = pageMetadata({ locale: 'pt', title, description, path: '/links/' })

export default function Page() {
  return <LinksPage locale='pt' />
}
