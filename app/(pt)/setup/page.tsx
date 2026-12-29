import { SetupPage } from '@/components/setup-page'
import { getDictionary } from '@/dictionaries'
import { pageMetadata } from '@/lib/metadata'

const { title, description } = getDictionary('pt').setup

export const metadata = pageMetadata({ locale: 'pt', title, description, path: '/setup/' })

export default function Page() {
  return <SetupPage locale='pt' />
}
