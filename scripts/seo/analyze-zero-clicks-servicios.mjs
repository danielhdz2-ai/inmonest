import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), 'output')
const data = JSON.parse(readFileSync(join(root, 'gsc-performance-page.json'), 'utf8'))
const rows = data.rows || []

function pathOf(url) {
  return url.replace('https://inmonest.com', '')
}

function classify(url) {
  const p = pathOf(url)
  if (p.includes('/gestoria/solicitar/')) return null
  if (/\/contrato-alquiler|\/contrato-arras|\/alquiler-temporada/.test(p)) return 'contrato-ciudad'
  if (p.startsWith('/gestoria/') && p.split('/').filter(Boolean).length === 2) return 'gestoria-nacional'
  if (p.startsWith('/gestoria/') && p.split('/').filter(Boolean).length === 3) return 'gestoria-ciudad'
  if (p.startsWith('/contratos-inmobiliarios')) return 'contratos-hub'
  return null
}

const SERVICE_KEY = /contrato-alquiler|contrato-arras|alquiler-temporada|arras-penitenciales|arras-confirmatorias|pack-arras|revision-correccion-arras|alquiler-habitacion|alquiler-local|alquiler-temporada|venta-completa|compra-completa|due-diligence|revision-alquiler|contrato-compraventa|rescision-alquiler/

const serviceRows = rows.filter((r) => {
  const p = pathOf(r.keys[0])
  if (!SERVICE_KEY.test(p)) return false
  return classify(r.keys[0]) != null
})

const zero = serviceRows.filter((r) => r.clicks === 0).sort((a, b) => b.impressions - a.impressions)
const highImp = zero.filter((r) => r.impressions >= 15)

console.log('Periodo: últimos ~90 días (export page GSC)\n')
console.log('URLs de servicio con 0 clics y >=15 impresiones:', highImp.length)
console.log('---\n')
for (const r of highImp.slice(0, 40)) {
  console.log(
    `${String(r.impressions).padStart(5)} imp · pos ${r.position.toFixed(1).padStart(5)} · ${pathOf(r.keys[0])}`,
  )
}

const nacional = serviceRows.filter((r) => classify(r.keys[0]) === 'gestoria-nacional')
console.log('\n--- Hubs /gestoria/servicio (nacional) ---')
for (const r of nacional.sort((a, b) => b.impressions - a.impressions)) {
  console.log(
    `${r.clicks}c ${r.impressions}i pos ${r.position.toFixed(1)} · ${pathOf(r.keys[0])}`,
  )
}

const byType = {}
for (const r of zero) {
  const c = classify(r.keys[0])
  if (!byType[c]) byType[c] = { urls: 0, impressions: 0, posSum: 0 }
  byType[c].urls++
  byType[c].impressions += r.impressions
  byType[c].posSum += r.position
}
console.log('\n--- Agregado URLs con 0 clics por tipo ---')
for (const [k, v] of Object.entries(byType)) {
  console.log(k, { urls: v.urls, impressions: v.impressions, avgPos: (v.posSum / v.urls).toFixed(1) })
}