'use client'

import { Check, Copy } from 'lucide'
import { useEffect, useState } from 'react'
import { Icon } from '@/components/icon'

const FEEDBACK_MS = 2000

interface CopyEmailButtonProps {
  email: string
  labels: { idle: string; copied: string }
}

export function CopyEmailButton({ email, labels }: CopyEmailButtonProps) {
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return
    const timeout = setTimeout(() => setIsCopied(false), FEEDBACK_MS)
    return () => clearTimeout(timeout)
  }, [isCopied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setIsCopied(true)
    } catch {
      // Sem permissão para a área de transferência: o endereço está escrito ao lado e pode ser selecionado
    }
  }

  return (
    <button
      type='button'
      onClick={copyEmail}
      className='flex items-center gap-2 rounded-md px-3 py-2 max-sm:-ml-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-black/5 hover:text-black dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white'
    >
      <Icon icon={isCopied ? Check : Copy} size={16} />
      <span aria-live='polite'>{isCopied ? labels.copied : labels.idle}</span>
    </button>
  )
}
