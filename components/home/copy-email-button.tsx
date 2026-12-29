'use client'

import { Check, Copy } from 'lucide'
import { useEffect, useState } from 'react'
import { secondaryButtonClass } from '@/components/button-class'
import { Icon } from '@/components/icon'

const FEEDBACK_MS = 2000

export function CopyEmailButton({ email }: { email: string }) {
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
    <button type='button' onClick={copyEmail} className={secondaryButtonClass}>
      <Icon icon={isCopied ? Check : Copy} size={18} />
      <span aria-live='polite'>{isCopied ? 'E-mail copiado' : 'Copiar e-mail'}</span>
    </button>
  )
}
