import { LinksPage } from '@/components/links-page'
import { getDictionary } from '@/dictionaries'
import { pageMetadata } from '@/lib/metadata'

const { title, description } = getDictionary('en').links

export const metadata = pageMetadata({ locale: 'en', title, description, path: '/links/' })

export default function Page() {
  return <LinksPage locale='en' />
}
