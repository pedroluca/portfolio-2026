import { HomePage } from '@/components/home/home-page'
import { pageMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'

export const metadata = pageMetadata({ locale: 'pt', description: site.description.pt, path: '/' })

export default function Page() {
  return <HomePage locale='pt' />
}
