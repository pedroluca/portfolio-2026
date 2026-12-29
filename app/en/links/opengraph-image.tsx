import { getDictionary } from '@/dictionaries'
import { renderOgImage } from '@/lib/og-image'
import { site } from '@/lib/site'

const { title, imageSubtitle } = getDictionary('en').links

export const alt = `${title} | ${site.name}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const dynamic = 'force-static'

export default function Image() {
  return renderOgImage({ eyebrow: site.name, title, subtitle: imageSubtitle })
}
