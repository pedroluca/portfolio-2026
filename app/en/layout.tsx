import { rootMetadata } from '@/lib/metadata'
import { RootDocument } from '../root-document'

export const metadata = rootMetadata('en')

export default function EnglishLayout({ children }: LayoutProps<'/en'>) {
  return <RootDocument locale='en'>{children}</RootDocument>
}
