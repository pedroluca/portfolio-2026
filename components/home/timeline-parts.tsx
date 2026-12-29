import type { TimelineItem } from '@/data/career'

// Peças comuns às duas versões da linha do tempo: vertical (celular) e horizontal (desktop)

// Item já no idioma da página, com o período formatado
export interface TimelineEntryData extends Pick<TimelineItem, 'id' | 'side'> {
  title: string
  place: string
  period: string
}

export interface TimelineYear {
  year: number
  items: TimelineEntryData[]
}

export interface TimelineProps {
  years: TimelineYear[]
  labels: { title: string; professional: string; academic: string }
}

export function TimelineTitle({ children }: { children: string }) {
  return (
    <h3 className='text-center text-lg font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400'>
      {children}
    </h3>
  )
}

export function TimelineEntry({ item }: { item: TimelineEntryData }) {
  return (
    <div>
      <h4 className='text-base leading-snug font-semibold text-black dark:text-white'>{item.title}</h4>
      <p className={`text-xs ${item.side === 'professional' ? 'text-blue-700 dark:text-blue-400' : 'text-violet-700 dark:text-violet-400'}`}>{item.place}</p>
      <p className='mt-0.5 text-xs text-zinc-600 dark:text-zinc-400'>{item.period}</p>
    </div>
  )
}

export function YearBadge({ year, className }: { year: number; className: string }) {
  return (
    <div
      className={`relative rounded-full bg-white px-3 py-1 text-sm font-semibold tabular-nums text-zinc-600 shadow-xs ring-1 ring-zinc-200 ring-inset transition-colors duration-500 dark:bg-zinc-800 dark:text-zinc-200 dark:shadow-none dark:ring-zinc-700 ${className}`}
    >
      {year}
    </div>
  )
}
