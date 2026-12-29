// Aparência comum aos botões do site. São só classes porque servem tanto para <a> quanto para <button>
const base = 'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-medium transition-colors'

export const primaryButtonClass = `${base} bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-300`

export const secondaryButtonClass = `${base} border border-zinc-300 text-zinc-900 hover:bg-black/5 dark:border-zinc-700 dark:text-white dark:hover:bg-white/10`
