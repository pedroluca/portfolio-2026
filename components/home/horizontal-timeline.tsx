'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { TimelineItem } from '@/data/career'

export interface TimelineYear {
  year: number
  professional: TimelineItem[]
  academic: TimelineItem[]
}

const COLUMN_WIDTH_REM = 20

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

function formatPeriod({ start, end, isEvent }: TimelineItem) {
  const startLabel = `${MONTHS[start[1]]}. ${start[0]}`
  if (end) return `${startLabel} — ${MONTHS[end[1]]}. ${end[0]}`
  return isEvent ? startLabel : `${startLabel} — Presente`
}

function TimelineEntry({ item }: { item: TimelineItem }) {
  return (
    <div>
      <h4 className='text-base leading-snug font-semibold text-black dark:text-white'>{item.title}</h4>
      <p className={`text-xs ${item.side === 'professional' ? 'text-blue-400' : 'text-violet-400'}`}>{item.place}</p>
      <p className='mt-0.5 text-xs text-zinc-400 dark:text-zinc-500'>{formatPeriod(item)}</p>
    </div>
  )
}

const sideLabelClassName = 'text-sm font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400'

/*
 * O scroll nunca é interceptado: a seção é mais alta que a tela exatamente na distância que a linha precisa
 * andar, o palco fica preso com `sticky` e o quanto já rolou vira deslocamento horizontal.
 * A altura sai toda do CSS (cqw = largura do conteúdo), então não há salto de layout na hidratação nem
 * erro de posição em links como /#projects-section.
 *
 * Fora da variante `pinned` (ver globals.css), vira uma lista com rolagem horizontal comum.
 */
export function HorizontalTimeline({ years }: { years: TimelineYear[] }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [reachedCount, setReachedCount] = useState(1)

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage) return

    const update = () => {
      const sectionRect = section.getBoundingClientRect()
      const stageRect = stage.getBoundingClientRect()
      const travel = sectionRect.height - stageRect.height
      // Sem distância a percorrer (tela larga o bastante para a linha toda), já nasce completa
      const progress = travel < 1 ? 1 : Math.min(1, Math.max(0, (stageRect.top - sectionRect.top) / travel))

      section.style.setProperty('--progress', String(progress))
      setReachedCount(Math.min(years.length, Math.floor(progress * years.length) + 1))
    }

    // O observer também dispara ao começar a observar, o que cobre a página recarregada no meio da linha
    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(section)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [years.length])

  const sectionStyle = {
    '--track': `${years.length * COLUMN_WIDTH_REM}rem`,
    '--travel': 'max(0px, var(--track) - 100cqw)',
    '--shift': 'calc(var(--progress, 0) * var(--travel))',
  } as CSSProperties

  return (
    <div className='@container hidden text-left sm:block'>
      <div ref={sectionRef} style={sectionStyle} className='pinned:h-[calc(100svh-4rem+var(--travel))]'>
        <div
          ref={stageRef}
          className='flex flex-col justify-center gap-5 pinned:sticky pinned:top-16 pinned:h-[calc(100svh-4rem)]'
        >
          <h3 className='text-center text-lg font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400'>
            Experiência
          </h3>

          <span className={sideLabelClassName}>Profissional</span>

          <div className='timeline-viewport overflow-x-auto pinned:overflow-hidden'>
            <ol
              style={{ gridTemplateColumns: `repeat(${years.length}, ${COLUMN_WIDTH_REM}rem)` }}
              className='grid w-(--track) grid-rows-[auto_auto_auto] pinned:translate-x-[calc(var(--shift)*-1)] pinned:will-change-transform'
            >
              {years.map(({ year, professional, academic }, index) => {
                const isReached = index < reachedCount
                const entriesClassName = `flex flex-col gap-3 pr-8 transition-opacity duration-500 ${isReached ? '' : 'pinned:opacity-30'}`

                return (
                  <li key={year} className='row-span-3 grid grid-rows-subgrid'>
                    <div className={`${entriesClassName} justify-end pb-5`}>
                      {professional.map((item) => (
                        <TimelineEntry key={item.id} item={item} />
                      ))}
                    </div>

                    <div className='relative flex items-center py-1'>
                      <div className='absolute inset-x-0 h-px bg-zinc-300 dark:bg-zinc-700' />
                      {/* Cada ano preenche só o seu trecho; juntos, parecem uma linha contínua */}
                      <div
                        style={{ scale: `clamp(0, var(--progress, 0) * ${years.length} - ${index}, 1) 1` }}
                        className='absolute inset-x-0 hidden h-0.5 origin-left bg-blue-500 pinned:block'
                      />
                      <div
                        className={`relative rounded-full bg-white px-3 py-1 text-sm font-semibold text-zinc-600 shadow-xs ring-1 ring-zinc-200 ring-inset transition-colors duration-500 dark:bg-zinc-800 dark:text-zinc-200 dark:shadow-none dark:ring-zinc-700 ${isReached ? 'pinned:bg-blue-600 pinned:text-white pinned:ring-blue-600' : ''}`}
                      >
                        {year}
                      </div>
                    </div>

                    <div className={`${entriesClassName} pt-5`}>
                      {academic.map((item) => (
                        <TimelineEntry key={item.id} item={item} />
                      ))}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>

          <span className={sideLabelClassName}>Acadêmica</span>
        </div>
      </div>
    </div>
  )
}
