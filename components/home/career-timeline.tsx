import { timelineItems } from '@/data/career'
import { HorizontalTimeline } from './horizontal-timeline'
import type { TimelineYear } from './timeline-parts'
import { VerticalTimeline } from './vertical-timeline'

// Anos com itens, do mais antigo pro mais recente
const years: TimelineYear[] = [...new Set(timelineItems.map((item) => item.start[0]))]
  .sort((a, b) => a - b)
  .map((year) => ({
    year,
    items: timelineItems.filter((item) => item.start[0] === year).sort((a, b) => a.start[1] - b.start[1]),
  }))

// No celular a ordem inverte, para o cargo atual aparecer primeiro
const latestFirst = years.map(({ year, items }) => ({ year, items: items.toReversed() })).toReversed()

export function CareerTimeline() {
  return (
    <div className='mt-8'>
      <VerticalTimeline years={latestFirst} />
      <HorizontalTimeline years={years} />
    </div>
  )
}
