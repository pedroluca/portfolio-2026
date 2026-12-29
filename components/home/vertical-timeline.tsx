'use client'

import { useEffect, useRef, useState } from 'react'
import { TimelineEntry, TimelineTitle, YearBadge, type TimelineProps } from './timeline-parts'

// Altura da tela em que a linha azul "anda": o que passa deste ponto já conta como lido
const HEAD_POSITION = 0.7

const legend = [
  { side: 'professional', dotClassName: 'bg-blue-700 dark:bg-blue-400' },
  { side: 'academic', dotClassName: 'bg-violet-700 dark:bg-violet-400' },
] as const

// Versão do celular: a página rola normalmente e só o preenchimento da linha acompanha o scroll
export function VerticalTimeline({ years, labels }: TimelineProps) {
  const listRef = useRef<HTMLOListElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const [reachedCount, setReachedCount] = useState(0)

  useEffect(() => {
    const list = listRef.current
    const fill = fillRef.current
    if (!list || !fill) return

    const update = () => {
      const { top, height } = list.getBoundingClientRect()
      // Altura zero: escondida no desktop
      if (height === 0) return

      // Perto do fim da página o ponto desce até a base da tela; sem isso, os últimos anos nunca acenderiam
      const remainingScroll = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
      const head = Math.max(window.innerHeight * HEAD_POSITION, window.innerHeight - remainingScroll)
      const filled = Math.min(height, Math.max(0, head - top))
      fill.style.scale = `1 ${filled / height}`
      setReachedCount([...list.querySelectorAll('li')].filter((year) => filled > year.offsetTop).length)
    }

    // O observer também dispara ao começar a observar, o que cobre a página recarregada no meio da lista
    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(list)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <div className='text-left sm:hidden'>
      <TimelineTitle>{labels.title}</TimelineTitle>

      <ul className='mt-2 mb-8 flex justify-center gap-5 text-sm text-zinc-500 dark:text-zinc-400'>
        {legend.map(({ side, dotClassName }) => (
          <li key={side} className='flex items-center gap-2'>
            <span className={`size-2 rounded-full ${dotClassName}`} />
            {labels[side]}
          </li>
        ))}
      </ul>

      <div className='relative'>
        {/* A linha passa pelo centro da coluna dos anos (w-14) */}
        <div className='absolute inset-y-0 left-7 w-px -translate-x-1/2 bg-zinc-300 dark:bg-zinc-700' />
        <div
          ref={fillRef}
          className='absolute inset-y-0 left-7 hidden w-0.5 origin-top -translate-x-1/2 scale-y-0 bg-blue-500 animated:block'
        />

        <ol ref={listRef} className='relative flex flex-col gap-8'>
          {years.map(({ year, items }, index) => {
            const isReached = index < reachedCount

            return (
              <li key={year} className='flex gap-4'>
                <div className='flex w-14 shrink-0 items-start justify-center'>
                  <YearBadge
                    year={year}
                    className={isReached ? 'animated:bg-blue-600 animated:text-white animated:ring-blue-600' : ''}
                  />
                </div>
                <div
                  className={`flex min-w-0 flex-col gap-5 pt-0.5 transition-opacity duration-500 ${isReached ? '' : 'animated:opacity-30'}`}
                >
                  {items.map((item) => (
                    <TimelineEntry key={item.id} item={item} />
                  ))}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
