import { rootMetadata } from '@/lib/metadata'
import { RootDocument } from '../root-document'

export const metadata = rootMetadata('pt')

export default function PortugueseLayout({ children }: LayoutProps<'/'>) {
  return <RootDocument locale='pt'>{children}</RootDocument>
}
