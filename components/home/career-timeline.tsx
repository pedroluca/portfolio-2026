import {
  academicCareer,
  professionalCareer,
  timelineItems,
  type CareerEntry,
  type TimelineItem,
} from '@/data/career'
import { HorizontalTimeline } from './horizontal-timeline'

function CareerCard({ title, place, period }: CareerEntry) {
  return (
    <div>
      <h4 className='text-base leading-snug font-semibold text-black dark:text-white'>{title}</h4>
      <p className='mt-0.5 text-sm text-blue-400'>{place}</p>
      <p className='mt-0.5 text-xs text-zinc-400 dark:text-zinc-500'>{period}</p>
    </div>
  )
}

function CareerList({ title, entries }: { title: string; entries: CareerEntry[] }) {
  return (
    <section className='flex flex-col gap-5'>
      <h3 className='text-2xl font-semibold'>{title}</h3>
      {entries.map((entry) => (
        <CareerCard key={entry.title} {...entry} />
      ))}
    </section>
  )
}

export function CareerTimeline() {
  // Anos com itens, do mais antigo pro mais recente
  const years = [...new Set(timelineItems.map((item) => item.start[0]))].sort((a, b) => a - b)

  const itemsOf = (side: TimelineItem['side'], year: number) =>
    timelineItems
      .filter((item) => item.side === side && item.start[0] === year)
      .sort((a, b) => a.start[1] - b.start[1])

  return (
    <div className='mt-8'>
      {/* Mobile: listas empilhadas */}
      <div className='flex flex-col gap-10 sm:hidden'>
        <CareerList title='Carreira Profissional' entries={professionalCareer} />
        <CareerList title='Carreira Acadêmica' entries={academicCareer} />
      </div>

      {/* Desktop: linha do tempo horizontal, guiada pelo scroll */}
      <HorizontalTimeline
        years={years.map((year) => ({
          year,
          professional: itemsOf('professional', year),
          academic: itemsOf('academic', year),
        }))}
      />
    </div>
  )
}
