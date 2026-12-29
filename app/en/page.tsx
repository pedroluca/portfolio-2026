import { HomePage } from '@/components/home/home-page'
import { pageMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'

export const metadata = pageMetadata({ locale: 'en', description: site.description.en, path: '/' })

export default function Page() {
  return <HomePage locale='en' />
}
