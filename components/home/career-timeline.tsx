import { timelineItems, type TimelineItem } from '@/data/career'
import { getDictionary, type Dictionary } from '@/dictionaries'
import { localize, type Locale } from '@/lib/i18n'
import { HorizontalTimeline } from './horizontal-timeline'
import type { TimelineEntryData, TimelineYear } from './timeline-parts'
import { VerticalTimeline } from './vertical-timeline'

function formatPeriod({ start, end, isEvent }: TimelineItem, { months, present }: Dictionary['period']) {
  const startLabel = `${months[start[1]]} ${start[0]}`
  if (end) return `${startLabel} — ${months[end[1]]} ${end[0]}`
  return isEvent ? startLabel : `${startLabel} — ${present}`
}

export function CareerTimeline({ locale }: { locale: Locale }) {
  const { timeline, period } = getDictionary(locale)

  // Traduz e formata aqui, no servidor: as linhas do tempo são Client Components e recebem só o texto final
  const toEntry = (item: TimelineItem): TimelineEntryData => ({
    id: item.id,
    side: item.side,
    title: item.title[locale],
    place: localize(item.place, locale),
    period: formatPeriod(item, period),
  })

  // Anos com itens, do mais antigo pro mais recente
  const years: TimelineYear[] = [...new Set(timelineItems.map((item) => item.start[0]))]
    .sort((a, b) => a - b)
    .map((year) => ({
      year,
      items: timelineItems
        .filter((item) => item.start[0] === year)
        .sort((a, b) => a.start[1] - b.start[1])
        .map(toEntry),
    }))

  // No celular a ordem inverte, para o cargo atual aparecer primeiro
  const latestFirst = years.map(({ year, items }) => ({ year, items: items.toReversed() })).toReversed()

  return (
    <div className='mt-8'>
      <VerticalTimeline years={latestFirst} labels={timeline} />
      <HorizontalTimeline years={years} labels={timeline} />
    </div>
  )
}
