// No Windows, o `next build` com `output: 'export'` grava os dados de prefetch em
// `__next.links/__PAGE__.txt`, mas o navegador pede `__next.links.__PAGE__.txt` e recebe 404.
// O Next só troca `/` por `.` no nome do arquivo, e no Windows o separador é `\`.
// Aqui cada pasta `__next.*` volta a ser um nome só. Em Linux e macOS não há nada a mover.
import { readdir, rename, rmdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = fileURLToPath(new URL('../out', import.meta.url))
let moved = 0

async function flatten(dir, target) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const source = path.join(dir, entry.name)
    const destination = `${target}.${entry.name}`

    if (entry.isDirectory()) {
      await flatten(source, destination)
    } else {
      await rename(source, destination)
      moved++
    }
  }

  // Só apaga pasta vazia: se sobrar algo inesperado, o build falha em vez de perder arquivo
  await rmdir(dir)
}

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue

    const child = path.join(dir, entry.name)
    await (entry.name.startsWith('__next.') ? flatten(child, child) : walk(child))
  }
}

await walk(outDir)
console.log(`Prefetch do export: ${moved} arquivo(s) renomeado(s)`)
