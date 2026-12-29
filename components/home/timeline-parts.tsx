import type { TimelineItem } from '@/data/career'

// Peças comuns às duas versões da linha do tempo: vertical (celular) e horizontal (desktop)

export interface TimelineYear {
  year: number
  items: TimelineItem[]
}

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

function formatPeriod({ start, end, isEvent }: TimelineItem) {
  const startLabel = `${MONTHS[start[1]]}. ${start[0]}`
  if (end) return `${startLabel} — ${MONTHS[end[1]]}. ${end[0]}`
  return isEvent ? startLabel : `${startLabel} — Presente`
}

export function TimelineTitle() {
  return (
    <h3 className='text-center text-lg font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400'>
      Experiência
    </h3>
  )
}

export function TimelineEntry({ item }: { item: TimelineItem }) {
  return (
    <div>
      <h4 className='text-base leading-snug font-semibold text-black dark:text-white'>{item.title}</h4>
      <p className={`text-xs ${item.side === 'professional' ? 'text-blue-700 dark:text-blue-400' : 'text-violet-700 dark:text-violet-400'}`}>{item.place}</p>
      <p className='mt-0.5 text-xs text-zinc-600 dark:text-zinc-400'>{formatPeriod(item)}</p>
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
