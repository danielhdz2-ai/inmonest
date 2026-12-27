import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const rows = JSON.parse(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'output/gsc-performance-page.json'), 'utf8'),
).rows

const FAMILIAS = [
  { id: 'venta-completa-reserva-escritura', label: 'Venta integral 687€' },
  { id: 'compra-completa-reserva-escritura', label: 'Compra integral 687€' },
  { id: 'pack-arras-plus-vendedor', label: 'Pack Arras Plus vendedor' },
  { id: 'pack-arras-revision-documental', label: 'Pack Arras Plus comprador' },
  { id: 'alquiler-temporada', label: 'Alquiler temporada' },
  { id: 'contrato-alquiler', label: 'Alquiler LAU larga duración' },
  { id: 'arras-penitenciales', label: 'Arras penitenciales' },
  { id: 'arras-confirmatorias', label: 'Arras confirmatorias' },
]

function path(u) {
  return u.replace('https://inmonest.com', '')
}

for (const f of FAMILIAS) {
  const g = rows
    .filter((r) => path(r.keys[0]).includes(f.id))
    .map((r) => ({ p: path(r.keys[0]), c: r.clicks, i: r.impressions, pos: r.position }))
  const t = g.reduce((a, x) => ({ c: a.c + x.c, i: a.i + x.i }), { c: 0, i: 0 })
  const nat = g.find((x) => x.p === `/gestoria/${f.id}`)
  console.log(
    `\n${f.label}`,
    `| ${t.c} clics | ${t.i} imp | ${g.length} URLs`,
    nat ? `| nacional: ${nat.c}c ${nat.i}i pos ${nat.pos.toFixed(1)}` : '| sin hub nacional en GSC',
  )
  const zero = g.filter((x) => x.c === 0 && x.i >= 10).sort((a, b) => b.i - a.i).slice(0, 6)
  if (zero.length) console.log('  0 clics:', zero.map((x) => `${x.i}i p${x.pos.toFixed(0)} ${x.p}`).join('\n           '))
}