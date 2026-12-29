import { SetupPage } from '@/components/setup-page'
import { getDictionary } from '@/dictionaries'
import { pageMetadata } from '@/lib/metadata'

const { title, description } = getDictionary('en').setup

export const metadata = pageMetadata({ locale: 'en', title, description, path: '/setup/' })

export default function Page() {
  return <SetupPage locale='en' />
}
